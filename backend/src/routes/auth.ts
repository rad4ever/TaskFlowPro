import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { db } from '../db/index.js';
import { users, insertUserSchema } from '../db/schema/users.js';
import { eq } from 'drizzle-orm';
import { hashPassword, comparePassword, validatePasswordStrength } from '../utils/password.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generatePasswordResetToken,
  verifyPasswordResetToken,
} from '../utils/jwt.js';
import { authMiddleware } from '../middleware/auth.js';

const authRouter = new Hono();

// Validation schemas
const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  companyId: z.number().positive('Invalid company ID'),
  phone: z.string().optional(),
  jobTitle: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

/**
 * POST /api/auth/register
 * Register a new user
 */
authRouter.post('/register', zValidator('json', registerSchema), async (c) => {
  try {
    const data = c.req.valid('json');

    // Validate password strength
    const passwordValidation = validatePasswordStrength(data.password);
    if (!passwordValidation.isValid) {
      return c.json(
        {
          success: false,
          message: 'Password does not meet requirements',
          errors: passwordValidation.errors,
        },
        400
      );
    }

    // Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, data.email))
      .limit(1);

    if (existingUser.length > 0) {
      return c.json(
        {
          success: false,
          message: 'User with this email already exists',
        },
        409
      );
    }

    // Hash password
    const passwordHash = await hashPassword(data.password);

    // Create user
    const userInsertResult = await db
      .insert(users)
      .values({
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        companyId: data.companyId,
        phone: data.phone,
        jobTitle: data.jobTitle,
      })
      .returning();
    
    const newUser = userInsertResult[0];

    // Generate tokens
    const accessToken = generateAccessToken({
      userId: newUser.id,
      email: newUser.email,
      companyId: newUser.companyId,
    });

    const refreshToken = generateRefreshToken({
      userId: newUser.id,
      email: newUser.email,
      companyId: newUser.companyId,
    });

    // Remove sensitive data
    const { passwordHash: _, mfaSecret: __, ...safeUser } = newUser;

    return c.json(
      {
        success: true,
        message: 'User registered successfully',
        data: {
          user: safeUser,
          accessToken,
          refreshToken,
        },
      },
      201
    );
  } catch (error) {
    console.error('Registration error:', error);
    return c.json(
      {
        success: false,
        message: 'Registration failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      500
    );
  }
});

/**
 * POST /api/auth/login
 * User login
 */
authRouter.post('/login', zValidator('json', loginSchema), async (c) => {
  try {
    const { email, password } = c.req.valid('json');

    // Find user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user) {
      return c.json(
        {
          success: false,
          message: 'Invalid email or password',
        },
        401
      );
    }

    // Check if user is active
    if (!user.isActive) {
      return c.json(
        {
          success: false,
          message: 'Account is deactivated. Please contact administrator.',
        },
        403
      );
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      return c.json(
        {
          success: false,
          message: 'Invalid email or password',
        },
        401
      );
    }

    // Update last login
    await db
      .update(users)
      .set({ lastLoginAt: new Date() })
      .where(eq(users.id, user.id));

    // Generate tokens
    const accessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      companyId: user.companyId,
    });

    const refreshToken = generateRefreshToken({
      userId: user.id,
      email: user.email,
      companyId: user.companyId,
    });

    // Remove sensitive data
    const { passwordHash: _, mfaSecret: __, ...safeUser } = user;

    return c.json({
      success: true,
      message: 'Login successful',
      data: {
        user: safeUser,
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return c.json(
      {
        success: false,
        message: 'Login failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      500
    );
  }
});

/**
 * POST /api/auth/refresh
 * Refresh access token
 */
authRouter.post('/refresh', zValidator('json', refreshSchema), async (c) => {
  try {
    const { refreshToken } = c.req.valid('json');

    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);

    // Generate new access token
    const newAccessToken = generateAccessToken({
      userId: payload.userId,
      email: payload.email,
      companyId: payload.companyId,
    });

    return c.json({
      success: true,
      message: 'Token refreshed successfully',
      data: {
        accessToken: newAccessToken,
      },
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    return c.json(
      {
        success: false,
        message: 'Token refresh failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      401
    );
  }
});

/**
 * POST /api/auth/logout
 * Logout user (client-side token removal)
 */
authRouter.post('/logout', authMiddleware, async (c) => {
  // In a real application, you might want to blacklist the token
  // For now, we just return success
  return c.json({
    success: true,
    message: 'Logged out successfully',
  });
});

/**
 * GET /api/auth/me
 * Get current user info
 */
authRouter.get('/me', authMiddleware, async (c) => {
  try {
    const currentUser = c.get('user');

    // Fetch full user details
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, currentUser.userId))
      .limit(1);

    if (!user) {
      return c.json(
        {
          success: false,
          message: 'User not found',
        },
        404
      );
    }

    // Remove sensitive data
    const { passwordHash: _, mfaSecret: __, ...safeUser } = user;

    return c.json({
      success: true,
      data: {
        user: safeUser,
      },
    });
  } catch (error) {
    console.error('Get user error:', error);
    return c.json(
      {
        success: false,
        message: 'Failed to get user info',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      500
    );
  }
});

/**
 * POST /api/auth/forgot-password
 * Request password reset
 */
authRouter.post('/forgot-password', zValidator('json', forgotPasswordSchema), async (c) => {
  try {
    const { email } = c.req.valid('json');

    // Find user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    // Always return success to prevent email enumeration
    if (!user) {
      return c.json({
        success: true,
        message: 'If the email exists, a password reset link has been sent',
      });
    }

    // Generate reset token
    const resetToken = generatePasswordResetToken({
      userId: user.id,
      email: user.email,
    });

    // TODO: Send email with reset link
    // For now, we'll just log it (in production, use email service)
    console.log(`Password reset token for ${email}: ${resetToken}`);
    console.log(`Reset link: ${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`);

    return c.json({
      success: true,
      message: 'If the email exists, a password reset link has been sent',
      // TODO: Remove this in production
      dev: {
        token: resetToken,
        link: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${resetToken}`,
      },
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return c.json(
      {
        success: false,
        message: 'Failed to process password reset request',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      500
    );
  }
});

/**
 * POST /api/auth/reset-password
 * Reset password with token
 */
authRouter.post('/reset-password', zValidator('json', resetPasswordSchema), async (c) => {
  try {
    const { token, password } = c.req.valid('json');

    // Validate password strength
    const passwordValidation = validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      return c.json(
        {
          success: false,
          message: 'Password does not meet requirements',
          errors: passwordValidation.errors,
        },
        400
      );
    }

    // Verify reset token
    const payload = verifyPasswordResetToken(token);

    // Hash new password
    const passwordHash = await hashPassword(password);

    // Update password
    await db
      .update(users)
      .set({ passwordHash, updatedAt: new Date() })
      .where(eq(users.id, payload.userId));

    return c.json({
      success: true,
      message: 'Password reset successfully',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return c.json(
      {
        success: false,
        message: 'Failed to reset password',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      400
    );
  }
});

export default authRouter;

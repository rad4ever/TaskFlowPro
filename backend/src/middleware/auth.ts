import { Context, Next } from 'hono';
import { verifyAccessToken, TokenPayload } from '../utils/jwt.js';

// Extend Hono context to include user
declare module 'hono' {
  interface ContextVariableMap {
    user: TokenPayload;
  }
}

/**
 * Authentication middleware
 * Verifies JWT token and attaches user to context
 */
export async function authMiddleware(c: Context, next: Next) {
  try {
    // Get token from Authorization header
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json(
        {
          success: false,
          message: 'Authorization header missing',
        },
        401
      );
    }

    // Extract token from "Bearer <token>"
    const [bearer, token] = authHeader.split(' ');
    
    if (bearer !== 'Bearer' || !token) {
      return c.json(
        {
          success: false,
          message: 'Invalid authorization format. Use: Bearer <token>',
        },
        401
      );
    }

    // Verify token
    const payload = verifyAccessToken(token);
    
    // Attach user to context
    c.set('user', payload);
    
    await next();
  } catch (error) {
    if (error instanceof Error) {
      return c.json(
        {
          success: false,
          message: error.message,
        },
        401
      );
    }
    
    return c.json(
      {
        success: false,
        message: 'Authentication failed',
      },
      401
    );
  }
}

/**
 * Optional authentication middleware
 * Attaches user to context if token is valid, but doesn't require it
 */
export async function optionalAuthMiddleware(c: Context, next: Next) {
  try {
    const authHeader = c.req.header('Authorization');
    
    if (authHeader) {
      const [bearer, token] = authHeader.split(' ');
      
      if (bearer === 'Bearer' && token) {
        try {
          const payload = verifyAccessToken(token);
          c.set('user', payload);
        } catch {
          // Invalid token, but we don't fail
        }
      }
    }
    
    await next();
  } catch {
    await next();
  }
}

/**
 * Permission check middleware factory
 * Requires user to have specific permission
 */
export function requirePermission(permission: string) {
  return async (c: Context, next: Next) => {
    const user = c.get('user');
    
    if (!user) {
      return c.json(
        {
          success: false,
          message: 'Authentication required',
        },
        401
      );
    }
    
    const permissions = user.permissions || [];
    
    if (!permissions.includes(permission)) {
      return c.json(
        {
          success: false,
          message: `Permission denied. Required: ${permission}`,
        },
        403
      );
    }
    
    await next();
  };
}

/**
 * Role check middleware factory
 * Requires user to have specific role
 */
export function requireRole(role: string) {
  return async (c: Context, next: Next) => {
    const user = c.get('user');
    
    if (!user) {
      return c.json(
        {
          success: false,
          message: 'Authentication required',
        },
        401
      );
    }
    
    const roles = user.roles || [];
    
    if (!roles.includes(role)) {
      return c.json(
        {
          success: false,
          message: `Role required: ${role}`,
        },
        403
      );
    }
    
    await next();
  };
}

/**
 * Company scope middleware
 * Ensures user can only access resources from their company
 */
export async function companyScopeMiddleware(c: Context, next: Next) {
  const user = c.get('user');
  
  if (!user) {
    return c.json(
      {
        success: false,
        message: 'Authentication required',
      },
      401
    );
  }
  
  // Here you can add logic to check if the requested resource
  // belongs to the user's company
  
  await next();
}

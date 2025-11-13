import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { serve } from '@hono/node-server';
import { config } from './config/index.js';
import authRouter from './routes/auth.js';

// Create Hono app
const app = new Hono();

// Middleware
app.use('*', logger());
app.use('*', cors({
  origin: config.cors.origins,
  credentials: true,
}));

// Health check endpoint
app.get('/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: config.server.nodeEnv,
    version: '0.2.0',
  });
});

// API Routes
app.get('/api', (c) => {
  return c.json({
    name: 'TaskFlow Pro API',
    version: '0.2.0',
    description: 'Task Management System API',
    docs: '/api/docs',
    status: 'operational',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        logout: 'POST /api/auth/logout',
        refresh: 'POST /api/auth/refresh',
        me: 'GET /api/auth/me',
        forgotPassword: 'POST /api/auth/forgot-password',
        resetPassword: 'POST /api/auth/reset-password',
      },
    },
  });
});

// Mount auth routes
app.route('/api/auth', authRouter);

// Welcome route
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>TaskFlow Pro - Backend API</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Cairo', Arial, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          max-width: 600px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          text-align: center;
        }
        h1 {
          color: #667eea;
          font-size: 2.5rem;
          margin-bottom: 10px;
        }
        .version {
          color: #666;
          font-size: 0.9rem;
          margin-bottom: 20px;
        }
        .status {
          display: inline-block;
          background: #10b981;
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.85rem;
          margin-bottom: 30px;
        }
        .description {
          color: #555;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        .links {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .link {
          display: inline-block;
          padding: 12px 24px;
          background: #667eea;
          color: white;
          text-decoration: none;
          border-radius: 10px;
          transition: all 0.3s;
          font-weight: 500;
        }
        .link:hover {
          background: #764ba2;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .features {
          margin-top: 30px;
          text-align: right;
        }
        .feature {
          background: #f3f4f6;
          padding: 10px 15px;
          margin: 10px 0;
          border-radius: 8px;
          border-right: 4px solid #667eea;
        }
        .emoji {
          font-size: 1.2rem;
          margin-left: 10px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 TaskFlow Pro</h1>
        <div class="version">الإصدار 0.2.0</div>
        <div class="status">⚡ يعمل</div>
        
        <p class="description">
          نظام إدارة المهام والتقييم والمتابعة<br>
          مفتوح المصدر بالكامل - مجاني تماماً بلا قيود
        </p>
        
        <div class="links">
          <a href="/api" class="link">📚 API Info</a>
          <a href="/health" class="link">💚 Health Check</a>
          <a href="${config.frontend.url}" class="link">🌐 Frontend</a>
        </div>
        
        <div class="features">
          <div class="feature">
            <span class="emoji">✅</span>
            <strong>RESTful API</strong> - واجهات برمجية حديثة
          </div>
          <div class="feature">
            <span class="emoji">🔐</span>
            <strong>آمن بالكامل</strong> - JWT, MFA, Encryption
          </div>
          <div class="feature">
            <span class="emoji">⚡</span>
            <strong>سريع جداً</strong> - مبني على Hono Framework
          </div>
          <div class="feature">
            <span class="emoji">🤖</span>
            <strong>ذكاء اصطناعي</strong> - اقتراحات وتنبؤات ذكية
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

// 404 handler
app.notFound((c) => {
  return c.json({
    error: 'Not Found',
    message: 'The requested resource was not found',
    path: c.req.path,
  }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error(`${err}`);
  return c.json({
    error: 'Internal Server Error',
    message: config.server.isDevelopment ? err.message : 'Something went wrong',
  }, 500);
});

// Start server
const port = config.server.port;
const host = config.server.host;

console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║              🚀 TaskFlow Pro Backend API                 ║
║                                                           ║
║  Version: 0.2.0                                          ║
║  Environment: ${config.server.nodeEnv.padEnd(11)}                              ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝

🌐 Server running on: http://${host}:${port}
📚 API Info: http://${host}:${port}/api
💚 Health Check: http://${host}:${port}/health
🎨 Frontend: ${config.frontend.url}

📝 Logs:
`);

serve({
  fetch: app.fetch,
  port,
  hostname: host,
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n👋 SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n👋 SIGINT received, shutting down gracefully...');
  process.exit(0);
});

export default app;

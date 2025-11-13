import { defineConfig } from 'drizzle-kit';

// Use environment variable or default to SQLite for development
const DATABASE_URL = process.env.DATABASE_URL || 'file:./dev.db';
const isSQLite = DATABASE_URL.startsWith('file:') || DATABASE_URL.includes('.db') || DATABASE_URL.includes('.sqlite') || !DATABASE_URL.startsWith('postgresql://');

export default defineConfig({
  schema: './src/db/schema/index.ts',
  out: './drizzle',
  dialect: isSQLite ? 'sqlite' : 'postgresql',
  dbCredentials: isSQLite
    ? {
        url: './dev.db',
      }
    : {
        url: DATABASE_URL,
      },
  verbose: true,
  strict: true,
});

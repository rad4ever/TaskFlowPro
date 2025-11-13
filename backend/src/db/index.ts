import { drizzle as drizzlePostgres } from 'drizzle-orm/postgres-js';
import { drizzle as drizzleSqlite } from 'drizzle-orm/better-sqlite3';
import postgres from 'postgres';
import Database from 'better-sqlite3';
import { config } from '../config/index.js';
import * as schema from './schema/index.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Determine database type from connection string
const connectionString = config.database.url;
const isSQLite = connectionString.startsWith('file:') || connectionString.includes('.db') || connectionString.includes('.sqlite');

let db: any;
let connection: any;

try {
  if (isSQLite || config.server.isDevelopment) {
    // Use SQLite for local development
    const dbPath = path.join(__dirname, '../../', 'dev.db');
    console.log(`📁 Using SQLite database at: ${dbPath}`);
    
    connection = new Database(dbPath);
    db = drizzleSqlite(connection, { schema });
    
    console.log('✅ SQLite database connection established');
  } else {
    // Use PostgreSQL for production
    connection = postgres(connectionString, {
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10,
    });
    
    db = drizzlePostgres(connection, { schema });
    
    console.log('✅ PostgreSQL database connection established');
  }
} catch (error) {
  console.error('❌ Failed to connect to database:', error);
  
  if (config.server.isDevelopment) {
    console.warn('⚠️  Running in development mode without database');
    console.warn('⚠️  Database operations will fail.');
  }
  
  throw error;
}

export { db, connection, isSQLite };
export default db;

// Helper function to close database connection
export const closeDatabase = async () => {
  try {
    if (isSQLite) {
      connection.close();
    } else {
      await connection.end();
    }
    console.log('✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error closing database connection:', error);
  }
};

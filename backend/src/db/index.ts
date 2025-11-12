import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { config } from '../config/index.js';
import * as schema from './schema/index.js';

// Create PostgreSQL connection
const connectionString = config.database.url;

// For development, we'll create a connection that's more resilient
let connection: postgres.Sql;
let db: ReturnType<typeof drizzle>;

try {
  // Create postgres connection
  connection = postgres(connectionString, {
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
  });

  // Create drizzle instance with schema
  db = drizzle(connection, { schema });

  console.log('✅ Database connection established');
} catch (error) {
  console.error('❌ Failed to connect to database:', error);
  
  // For development without actual database, create a mock
  if (config.server.isDevelopment) {
    console.warn('⚠️  Running in development mode without database');
    console.warn('⚠️  Database operations will fail. Please set up PostgreSQL.');
  }
  
  throw error;
}

export { db, connection };
export default db;

// Helper function to close database connection
export const closeDatabase = async () => {
  try {
    await connection.end();
    console.log('✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error closing database connection:', error);
  }
};

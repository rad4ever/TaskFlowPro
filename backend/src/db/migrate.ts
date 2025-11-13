import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to database file
const dbPath = path.join(__dirname, '../../', 'dev.db');
console.log(`📁 Database path: ${dbPath}`);

// Create connection
const connection = new Database(dbPath);
const db = drizzle(connection);

// Run migrations
console.log('🚀 Running migrations...');

try {
  migrate(db, { migrationsFolder: './drizzle' });
  console.log('✅ Migrations completed successfully!');
} catch (error) {
  console.error('❌ Migration failed:', error);
  process.exit(1);
} finally {
  connection.close();
  console.log('👋 Database connection closed');
}

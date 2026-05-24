import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'
import path from 'path'

const sqlite = new Database(path.join(process.cwd(), 'local.db'))
export const db = drizzle(sqlite, { schema })

// Run migrations on startup
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'

try {
  migrate(db, { migrationsFolder: './drizzle' })
} catch (error) {
  console.warn('Migration folder not found or migration error:', error)
}

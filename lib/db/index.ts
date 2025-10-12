import { drizzle } from 'drizzle-orm/vercel-postgres';
import { sql } from '@vercel/postgres';
import * as schema from './schema';

export const db = drizzle(sql, { schema });

// ✅ Database connection helper
export async function testConnection() {
  try {
    await sql`SELECT 1`;
    console.log('✅ Database connection successful');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

// ✅ Database health check
export async function getDatabaseHealth() {
  try {
    const result = await sql`
      SELECT 
        'database' as service,
        'healthy' as status,
        NOW() as timestamp,
        (SELECT COUNT(*) FROM users) as user_count,
        (SELECT COUNT(*) FROM self_care_activities) as activity_count,
        (SELECT COUNT(*) FROM user_pets) as pet_count
    `;
    return result.rows[0];
  } catch (error) {
    console.error('Database health check failed:', error);
    return {
      service: 'database',
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export * from './schema';

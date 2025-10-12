import { migrate } from 'drizzle-orm/vercel-postgres/migrator';
import { db } from './index';

async function main() {
  console.log('🚀 Running database migrations...');
  
  try {
    await migrate(db, { 
      migrationsFolder: './lib/db/migrations' 
    });
    
    console.log('✅ Migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

main();

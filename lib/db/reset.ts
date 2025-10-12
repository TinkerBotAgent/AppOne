import { db } from './index';
import { sql } from '@vercel/postgres';

async function resetDatabase() {
  console.log('🗑️ Resetting database...');
  
  try {
    // Drop all tables in the correct order (respecting foreign key constraints)
    await sql`
      DROP TABLE IF EXISTS 
        pet_interactions,
        user_analytics,
        notifications,
        share_posts,
        referral_rewards,
        invite_codes,
        support_messages,
        group_memberships,
        community_groups,
        friendships,
        user_badges,
        badges,
        pet_accessories,
        user_pets,
        pet_types,
        user_activities,
        self_care_activities,
        users
      CASCADE;
    `;
    
    console.log('✅ Database reset completed successfully!');
    console.log('💡 Run "npm run db:migrate" to recreate tables');
    console.log('💡 Run "npm run db:seed" to populate with default data');
    
  } catch (error) {
    console.error('❌ Database reset failed:', error);
    throw error;
  }
}

// Run reset if called directly
if (require.main === module) {
  resetDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

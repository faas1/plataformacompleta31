import { decrypt } from './server/lib/credentialsManager';
import { db } from './server/db';
import { supabaseConfig } from './shared/db-schema';

async function migrateCreds() {
  try {
    const configs = await db.select().from(supabaseConfig).limit(1);
    
    if (configs.length === 0) {
      console.log('No Supabase config found in database');
      return;
    }
    
    const config = configs[0];
    const url = decrypt(config.supabaseUrl);
    const anonKey = decrypt(config.supabaseAnonKey);
    
    console.log('✅ Decrypted Supabase credentials:');
    console.log('URL:', url);
    console.log('Anon Key:', anonKey.substring(0, 30) + '...');
    
  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
  process.exit(0);
}

migrateCreds();

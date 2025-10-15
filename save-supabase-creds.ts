import { decrypt, encrypt, credentialsStorage, saveCredentialsToFile } from './server/lib/credentialsManager';
import { db } from './server/db';
import { supabaseConfig } from './shared/db-schema';

async function saveCreds() {
  try {
    const configs = await db.select().from(supabaseConfig).limit(1);
    
    if (configs.length === 0) {
      console.log('No Supabase config found in database');
      return;
    }
    
    const config = configs[0];
    const url = decrypt(config.supabaseUrl);
    const anonKey = decrypt(config.supabaseAnonKey);
    
    console.log('✅ Decrypted credentials from database');
    console.log('URL:', url);
    console.log('Anon Key:', anonKey);
    console.log('');
    
    // Save to credentials manager for client ID "1" (default admin)
    const clientId = '1';
    const credentials = {
      url: url,
      anon_key: anonKey,
      bucket: config.supabaseBucket || 'receipts'
    };
    
    const encryptedCredentials = encrypt(JSON.stringify(credentials));
    
    if (!credentialsStorage.has(clientId)) {
      credentialsStorage.set(clientId, new Map());
    }
    credentialsStorage.get(clientId)!.set('supabase', encryptedCredentials);
    
    // Save to file
    const saved = saveCredentialsToFile();
    
    if (saved) {
      console.log('✅ Credentials saved to credentials manager!');
      console.log('✅ Client ID:', clientId);
      console.log('');
      console.log('Now testing connection...');
    } else {
      console.log('❌ Failed to save credentials');
    }
    
  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
  process.exit(0);
}

saveCreds();

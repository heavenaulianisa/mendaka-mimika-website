import dotenv from 'dotenv';
dotenv.config();

import mysql from 'mysql2/promise';

async function testConnection() {
  try {
    console.log('🔌 Testing database connection...');
    console.log('Database URL:', process.env.DATABASE_URL?.replace(/:[^:]*@/, ':***@'));
    
    const connection = await mysql.createConnection({
      uri: process.env.DATABASE_URL,
    });
    
    const [rows] = await connection.execute('SELECT 1 as test');
    console.log('✅ Database connection successful!', rows);
    
    // Test if tables exist
    const [tables] = await connection.execute('SHOW TABLES');
    console.log('📊 Available tables:', tables);
    
    await connection.end();
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
}

testConnection();

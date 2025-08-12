import dotenv from 'dotenv';
dotenv.config();

console.log('🔍 Environment check...');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('PORT:', process.env.PORT);
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('DATABASE_URL:', process.env.DATABASE_URL?.replace(/:[^:]*@/, ':***@'));

// Test MySQL connection
import mysql from 'mysql2/promise';

async function testDB() {
  try {
    console.log('\n🔌 Testing MySQL connection...');
    
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || "127.0.0.1",
      user: process.env.DB_USER || "root", 
      password: process.env.DB_PASSWORD || "Admin123",
      database: process.env.DB_NAME || "atuka_db",
      port: parseInt(process.env.DB_PORT || "3306"),
    });
    
    const [rows] = await connection.execute('SELECT 1 as test');
    console.log('✅ Database connection successful!', rows);
    
    // Check tables
    const [tables] = await connection.execute('SHOW TABLES');
    console.log('📊 Available tables:', tables);
    
    await connection.end();
    console.log('✅ Database test completed successfully!');
    
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
}

testDB();

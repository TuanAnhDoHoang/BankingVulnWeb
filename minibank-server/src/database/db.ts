import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Kiểm tra các biến bắt buộc
if (!process.env.DB_USER || !process.env.DB_PASSWORD) {
  console.error("Thiếu thông tin cấu hình database trong file .env");
  process.exit(1); // Dừng app nếu không có cấu hình
}

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME
});

export default pool;
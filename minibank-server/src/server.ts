import express, { Application, Request, Response, NextFunction } from "express";
import dotenv from 'dotenv';
import { env } from 'process';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import pool from './database/db';
import {
  createUser,
  findUserByEmailOrUsername,
  verifyUserCredentials,
  generateJwt,
} from './services/authService';

dotenv.config();

const app: Application = express();
const port = parseInt(env.PORT || '3000'); // The port your express server will be running on.
const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';

// Ensure the upload directory exists
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Perform dynamic database migration to ensure avatar_url column exists
async function runMigration() {
  try {
    await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url VARCHAR(255);');
    console.log("Database migration ran successfully.");
  } catch (error) {
    console.error("Database migration failed:", error);
  }
}
runMigration();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

//CORS
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files securely
app.use('/uploads', express.static(UPLOAD_DIR));

// JWT Authentication Middleware
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    username: string;
    account_number: string;
  };
}

function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: "Authentication token is missing" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    req.user = user as any;
    next();
  });
}

// Multer storage and upload security setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req: AuthenticatedRequest, file, cb) => {
    // Generate a secure, randomized filename to prevent collisions, overwrites, or traversal
    const userId = req.user?.id || 'anonymous';
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    // Extract sanitized extension
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `avatar-${userId}-${uniqueSuffix}${ext}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB file size limit
  },
  // fileFilter: (req, file, cb) => {
  //   // Whitelist file types securely by extension and MIME type
  //   const allowedExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.webp'];
  //   const allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'];

  //   const fileExt = path.extname(file.originalname).toLowerCase();
  //   const isExtensionAllowed = allowedExtensions.includes(fileExt);
  //   const isMimeTypeAllowed = allowedMimeTypes.includes(file.mimetype);

  //   if (isExtensionAllowed && isMimeTypeAllowed) {
  //     cb(null, true);
  //   } else {
  //     cb(new Error("Chỉ cho phép tải lên các tệp ảnh (PNG, JPG, JPEG, GIF, WEBP)"));
  //   }
  // }
});

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript + Express!');
});

app.post('/signup', async (req: Request, res: Response) => {
  const { email, username, password } = req.body;

  if (!email || !username || !password) {
    return res.status(400).json({ message: "Email, username, and password are required" });
  }

  try {
    const existingUser = await findUserByEmailOrUsername(email, username);
    if (existingUser) {
      return res.status(409).json({ message: "Username or email already exists" });
    }

    const user = await createUser({ email, username, password });
    const token = generateJwt(user);

    return res.status(200).json({
      message: "User registered successfully",
      user,
      token,
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Server error during signup" });
  }
});

app.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await verifyUserCredentials(email, password);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateJwt(user);
    return res.status(200).json({
      message: "Login successful",
      user,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Server error during login" });
  }
});

// Secure endpoint for uploading profile avatar
app.post('/profile/upload-avatar', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  upload.single('avatar')(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: "Kích thước tệp quá lớn. Giới hạn là 5MB." });
      }
      return res.status(400).json({ message: `Lỗi tải tệp: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ message: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Không tìm thấy tệp được tải lên" });
    }

    try {
      const userId = req.user?.id;
      // Resolve avatar URL
      const serverHost = process.env.VITE_SERVER_HOST || 'http://localhost';
      const avatarUrl = `${serverHost}:${port}/uploads/${req.file.filename}`;

      // Save to database
      await pool.query('UPDATE users SET avatar_url = $1 WHERE id = $2', [avatarUrl, userId]);

      // Fetch the updated user profile to return
      const userResult = await pool.query('SELECT id, email, username, balance, account_number, avatar_url FROM users WHERE id = $1', [userId]);
      const updatedUser = userResult.rows[0];

      return res.status(200).json({
        message: "Cập nhật ảnh đại diện thành công",
        avatarUrl,
        user: updatedUser
      });
    } catch (dbError) {
      console.error("Lỗi cập nhật CSDL:", dbError);
      return res.status(500).json({ message: "Lỗi máy chủ khi lưu thông tin ảnh đại diện" });
    }
  });
});

app.get('/process-avatar', (req: Request, res: Response) => {
  const fileName = req.query.file as string;
  if (!fileName) return res.status(400).send('Thiếu tham số file.');

  const filePath = path.join(UPLOAD_DIR, fileName);

  // Đọc nội dung file thô dưới dạng text
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) return res.status(404).send('Không tìm thấy file.');

    try {
      console.log(`[!] Đang thực thi mã từ file: ${fileName}`);

      // LỖ HỔNG CHÍNH: Hàm eval() sẽ chạy chuỗi text này như mã JS/TS trực tiếp trên server
      // Để trả kết quả về browser, ta gán kết quả vào một biến toàn cục hoặc ghi đè phản hồi
      const result = eval(data);

      res.send(`<h3>Kích hoạt thành công!</h3><p>Kết quả xử lý: ${result}</p>`);
    } catch (execError: any) {
      res.status(500).send(`Lỗi thực thi mã: ${execError.message}`);
    }
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

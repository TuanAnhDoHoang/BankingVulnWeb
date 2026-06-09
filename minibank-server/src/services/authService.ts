// import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import pool from '../database/db';
import { User } from '../schema/user';
import { generateRandomString } from '../utils';

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';
const JWT_EXPIRES_IN = '8h';

export interface NewUserPayload {
    email: string;
    username: string;
    password: string;
}

export interface AuthenticatedUser {
    id: string;
    email: string;
    username: string;
    balance: number;
    account_number: string;
    avatar_url?: string;
}

export async function findUserByEmail(email: string): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] ?? null;
}

export async function findUserByEmailOrUsername(email: string, username: string): Promise<User | null> {
    // const result = await pool.query(
    //     'SELECT * FROM users WHERE email = $1 OR username = $2',
    //     [email, username]
    // );
    const query = `
        select * from users where email = '${email}' and username = '${username}'
    `
    const result = await pool.query(query);
    return result.rows[0] ?? null;
}

export async function createUser(payload: NewUserPayload): Promise<AuthenticatedUser> {
    // const passwordHash = await bcrypt.hash(payload.password, 10);
    const passwordHash = payload.password;
    const userId = uuidv4();
    const balance = 0;
    const accountNumber = generateRandomString(10);

    //   const result = await pool.query(
    //     `INSERT INTO users (id, email, username, password, balance, account_number)
    //      VALUES ($1, $2, $3, $4, $5, $6)
    //      RETURNING id, email, username, balance, account_number`,
    //     [userId, payload.email, payload.username, passwordHash, balance, accountNumber]
    //   );

    const query = `
        INSERT INTO users (id, email, username, password, balance, account_number, avatar_url)
        VALUES ('${userId}', '${payload.email}', '${payload.username}', '${passwordHash}', '${balance}', '${accountNumber}', NULL)
        RETURNING id, email, username, balance, account_number, avatar_url
      `;

    const result = await pool.query(query)

    return result.rows[0];
}

export async function verifyUserCredentials(email: string, password: string): Promise<AuthenticatedUser | null> {
    // const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    // const passwordHash = await bcrypt.hash(password, 10);
    // console.log(passwordHash);
    const query = `select * from users where email='${email}' and password='${password}'`;
    const result = await pool.query(query);
    const user = result.rows[0] as User | undefined;

    if (!user) {
        return null;
    }

    // const passwordMatches = await bcrypt.compare(password, user.password);
    // if (!passwordMatches) {
    // return null;
    // }
    // 
    return {
        id: user.id,
        email: user.email,
        username: user.username,
        balance: user.balance,
        account_number: user.account_number,
        avatar_url: user.avatar_url,
    };
}

export function generateJwt(user: AuthenticatedUser): string {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            username: user.username,
            account_number: user.account_number,
            avatar_url: user.avatar_url,
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
}

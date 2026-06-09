export interface User {
  id: string; // UUID
  email: string;
  username: string;
  password: string;
  balance: number;
  account_number: string;
  avatar_url?: string;
}
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export interface LoginCredentials {
  url: string;
  email: string;
  password: string;
}

const loginCredentials: LoginCredentials = {
  url: process.env.APP_URL || '',
  email: process.env.APP_USERNAME || '',
  password: process.env.APP_PASSWORD || '',
};

if (!loginCredentials.url || !loginCredentials.email || !loginCredentials.password) {
  throw new Error('Missing required environment variables. Copy .env.example to .env and fill in your credentials.');
}

export default loginCredentials;

import dotenv from "dotenv"
import { resolve } from "node:path"

export const NODE_ENV = process.env.NODE_ENV || "production"

const envFiles = {
  development: "dev.env",
  production: "prod.env",
};

// على Vercel المتغيرات محقونة مسبقًا في process.env؛ نستعمل dotenv محليًا فقط
if (!process.env.VERCEL) {
  const targetFile = envFiles[NODE_ENV] || envFiles.development;
  dotenv.config({ path: resolve(`./config/${targetFile}`) });
}

// dotenv.config({ path: resolve(`./config/${envPath.production}`) });
export const db_uri = process.env.db_uri
export const port = process.env.port
export const SALT_ROUND=process.env.SALT_ROUND
export const ENC_KEY=process.env.ENC_KEY
//token
//ADMIN
export const ACCESS_TOKEN_ADMIN_SECRET=process.env.ACCESS_TOKEN_ADMIN_SECRET
export const REFRESH_TOKEN_ADMIN_SECRET=process.env.REFRESH_TOKEN_ADMIN_SECRET
export const ACCESS_TOKEN_ADMIN_EXPIRE_IN=process.env.ACCESS_TOKEN_ADMIN_EXPIRE_IN
export const REFRESH_TOKEN_ADMIN_EXPIRE_IN=process.env.REFRESH_TOKEN_ADMIN_EXPIRE_IN
//USER
export const ACCESS_TOKEN_USER_SECRET=process.env.ACCESS_TOKEN_USER_SECRET
export const REFRESH_TOKEN_USER_SECRET=process.env.REFRESH_TOKEN_USER_SECRET
export const ACCESS_TOKEN_USER_EXPIRE_IN=process.env.ACCESS_TOKEN_USER_EXPIRE_IN
export const REFRESH_TOKEN_USER_EXPIRE_IN=process.env.REFRESH_TOKEN_USER_EXPIRE_IN
//client id
export const client_id=process.env.client_id
//cloudinary
export const CLOUDINARY_CLOUD_NAME=process.env.CLOUDINARY_CLOUD_NAME
export const CLOUDINARY_API_KEY=process.env.CLOUDINARY_API_KEY
export const CLOUDINARY_API_SECRET=process.env.CLOUDINARY_API_SECRET
//send Email
export const USER_EMAIL=process.env.USER_EMAIL
export const USER_PASS=process.env.USER_PASS 
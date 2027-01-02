import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { Pool } from "pg";

const pool = (globalThis.__authPool ??= new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
}));

export const auth = betterAuth({
  database: pool,
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  user: {
    additionalFields: {
      // input: false = pengguna tidak bisa menjadikan dirinya admin
      role: { type: "string", defaultValue: "user", input: false },
      username: { type: "string", required: false },
    },
  },
  plugins: [nextCookies()],
});

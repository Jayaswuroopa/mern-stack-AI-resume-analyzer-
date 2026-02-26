/**
 * Password hashing utilities using bcrypt.
 * We use a single place for hashing so cost factor can be changed easily.
 */

import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

/**
 * Hashes a plain-text password for storage.
 * Never store plain passwords; bcrypt is one-way and slow by design.
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

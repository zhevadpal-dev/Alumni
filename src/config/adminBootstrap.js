/**
 * Sole-Admin Environment Bootstrap
 *
 * When BOTH `ADMIN_EMAIL` and `ADMIN_PASSWORD` are configured in the environment
 * (e.g., Render.com Environment Variables), runs inside a PostgreSQL transaction
 * on startup (after migrations) to:
 *   1. Upsert the configured Admin account using Alumly's exact `crypto.scrypt` hashing.
 *   2. Reassign foreign-key references (`job_postings.poster_id`, `announcements.author_id`)
 *      from any other existing `admin` accounts to the new sole Admin, and remove
 *      old admin applications cleanly.
 *   3. Delete all other `admin` rows so only the env-configured Admin remains.
 *
 * If either env var is missing/empty, skips silently with zero database changes.
 * NEVER logs passwords or hashes.
 */

const { pool } = require('./db');
const { hashPassword } = require('../utils/password');

async function syncSoleAdminFromEnv() {
  const rawEmail = process.env.ADMIN_EMAIL ? String(process.env.ADMIN_EMAIL).trim() : '';
  const rawPassword = process.env.ADMIN_PASSWORD ? String(process.env.ADMIN_PASSWORD) : '';

  if (!rawEmail || !rawPassword.trim()) {
    return { skipped: true };
  }

  const email = rawEmail.toLowerCase();
  const adminName =
    process.env.ADMIN_NAME && String(process.env.ADMIN_NAME).trim()
      ? String(process.env.ADMIN_NAME).trim()
      : 'Admin';

  const passwordHash = await hashPassword(rawPassword);
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // 1. Upsert sole admin account (case-insensitive email lookup)
    const existingRes = await client.query(
      'SELECT id FROM users WHERE LOWER(email) = $1 LIMIT 1',
      [email]
    );

    let newAdminId;
    if (existingRes.rows[0]) {
      const updateRes = await client.query(
        `UPDATE users
         SET name = $1,
             email = $2,
             role = 'admin',
             password_hash = $3,
             updated_at = NOW()
         WHERE id = $4
         RETURNING id`,
        [adminName, email, passwordHash, existingRes.rows[0].id]
      );
      newAdminId = updateRes.rows[0].id;
    } else {
      const insertRes = await client.query(
        `INSERT INTO users (
           name, email, role, department, password_hash,
           avatar_style, avatar_bg, created_at, updated_at
         )
         VALUES ($1, $2, 'admin', 'Administration', $3, 'lorelei', 'ffd5dc', NOW(), NOW())
         RETURNING id`,
        [adminName, email, passwordHash]
      );
      newAdminId = insertRes.rows[0].id;
    }

    // 2. Find all other existing admin accounts
    const oldAdminsRes = await client.query(
      `SELECT id FROM users WHERE LOWER(role) = 'admin' AND id <> $1`,
      [newAdminId]
    );
    const oldAdminIds = oldAdminsRes.rows.map((r) => r.id);

    let deletedCount = 0;
    if (oldAdminIds.length > 0) {
      // 3. Reassign foreign keys referencing users(id) so listings/bulletins remain intact
      await client.query(
        'UPDATE job_postings SET poster_id = $1 WHERE poster_id = ANY($2::int[])',
        [newAdminId, oldAdminIds]
      );
      await client.query(
        'UPDATE announcements SET author_id = $1 WHERE author_id = ANY($2::int[])',
        [newAdminId, oldAdminIds]
      );
      await client.query(
        'DELETE FROM applications WHERE user_id = ANY($1::int[])',
        [oldAdminIds]
      );

      // 4. Delete all other admin accounts
      const deleteRes = await client.query(
        `DELETE FROM users WHERE LOWER(role) = 'admin' AND id <> $1`,
        [newAdminId]
      );
      deletedCount = deleteRes.rowCount || 0;
    }

    await client.query('COMMIT');
    console.log(
      `[Bootstrap] Sole admin account synced for ${email}; removed ${deletedCount} old admin(s).`
    );
    return { skipped: false, adminId: newAdminId, deletedCount };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

module.exports = {
  syncSoleAdminFromEnv
};

/**
 * Database Configuration & Connection Pool
 * 
 * Configures the PostgreSQL connection pool using 'pg'.
 * Reads from process.env.DATABASE_URL with fallback to individual DB_* env variables.
 */

const { Pool } = require('pg');
require('dotenv').config();

// Determine connection settings (Render.com DATABASE_URL + SSL, with local fallback)
const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
const isLocalDatabaseUrl =
  hasDatabaseUrl && /@(localhost|127\.0\.0\.1|db)(:|\/|$)/i.test(process.env.DATABASE_URL);

const useSsl =
  process.env.DB_SSL === 'true' ||
  (hasDatabaseUrl &&
    process.env.DB_SSL !== 'false' &&
    (process.env.NODE_ENV === 'production' || !isLocalDatabaseUrl));

const poolConfig = hasDatabaseUrl
  ? {
      connectionString: process.env.DATABASE_URL,
      ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {})
    }
  : {
      host: process.env.DB_HOST || process.env.PGHOST || 'db',
      port: parseInt(process.env.DB_PORT || process.env.PGPORT, 10) || 5432,
      user: process.env.DB_USER || process.env.PGUSER || 'alumni_user',
      password: process.env.DB_PASSWORD || process.env.PGPASSWORD || 'alumni_secret_password',
      database: process.env.DB_NAME || process.env.PGDATABASE || 'alumni_db',
      ...(process.env.DB_SSL === 'true' ? { ssl: { rejectUnauthorized: false } } : {})
    };

const pool = new Pool({
  ...poolConfig,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client:', err.message);
});

/**
 * Execute a SQL query with optional parameters
 * @param {string} text - SQL statement
 * @param {Array} [params] - Query parameters
 * @returns {Promise<import('pg').QueryResult>}
 */
const query = (text, params) => pool.query(text, params);

/**
 * Test database connectivity on application startup
 * @returns {Promise<boolean>}
 */
const testConnection = async () => {
  try {
    const res = await pool.query('SELECT NOW() as now, current_database() as db');
    console.log(`✓ PostgreSQL Connected: database "${res.rows[0].db}" at ${res.rows[0].now}`);
    return true;
  } catch (err) {
    console.error('✗ PostgreSQL Connection Error:', err.message);
    throw err;
  }
};

module.exports = {
  pool,
  query,
  testConnection
};

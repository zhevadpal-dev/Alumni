const app = require('./src/app');
const { testConnection } = require('./src/config/db');
const { runMigrations } = require('./src/migrations/runner');
const { syncSoleAdminFromEnv } = require('./src/config/adminBootstrap');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // 1. Verify PostgreSQL connection and log success
    await testConnection();

    // 2. Ensure all tables, columns, and seeds are idempotently migrated on startup
    await runMigrations();

    // 3. Optionally sync sole admin account from ADMIN_EMAIL / ADMIN_PASSWORD env vars
    await syncSoleAdminFromEnv();
  } catch (err) {
    console.error('Warning: Database initialization encountered an error:', err.message);
  }

  // 3. Start listening for incoming HTTP connections (0.0.0.0 for Render & Docker compatibility)
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();

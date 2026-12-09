/**
 * Health Controller (System Monitoring & Telemetry)
 * Gathers server runtime telemetry, uptime, memory, and environment details.
 */

const { query } = require('../config/db');

class HealthController {
  /**
   * GET /api/health & GET /health
   * Runs a lightweight PostgreSQL connectivity check (SELECT 1) and returns
   * comprehensive system health telemetry in JSON format (no secrets exposed).
   */
  static async getHealth(req, res) {
    const mem = process.memoryUsage();
    const uptimeSeconds = process.uptime();

    let databaseStatus = 'connected';
    try {
      await query('SELECT 1');
    } catch (_) {
      databaseStatus = 'disconnected';
    }

    const isHealthy = databaseStatus === 'connected';

    return res.status(isHealthy ? 200 : 503).json({
      status: isHealthy ? 'OK' : 'DEGRADED',
      healthy: isHealthy,
      database: databaseStatus,
      message: isHealthy ? 'Alumly API is running healthy' : 'Alumly API database check failed',
      timestamp: new Date().toISOString(),
      uptime: uptimeSeconds,
      uptimeFormatted: `${Math.floor(uptimeSeconds / 60)}m ${Math.floor(uptimeSeconds % 60)}s`,
      environment: process.env.NODE_ENV || 'development',
      service: 'Alumly Backend',
      version: '1.0.0',
      system: {
        platform: process.platform,
        arch: process.arch,
        nodeVersion: process.version,
        pid: process.pid
      },
      memory: {
        rss: `${(mem.rss / 1024 / 1024).toFixed(2)} MB`,
        heapTotal: `${(mem.heapTotal / 1024 / 1024).toFixed(2)} MB`,
        heapUsed: `${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB`,
        external: `${(mem.external / 1024 / 1024).toFixed(2)} MB`
      }
    });
  }
}

module.exports = HealthController;

-- ==============================================================================
-- Migration 006: Add Password Reset Token & Expiry Columns to Users Table
-- ==============================================================================
-- Idempotent migration supporting secure 1-hour token-based password recovery.

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS reset_password_token VARCHAR(255),
  ADD COLUMN IF NOT EXISTS reset_password_expires TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_users_reset_password_token
  ON users (reset_password_token)
  WHERE reset_password_token IS NOT NULL;

-- ==============================================================================
-- Migration 007: Add Character Avatar Customization Columns to Users Table
-- ==============================================================================
-- Safe, backward-compatible migration for DiceBear v9 illustrated character avatars.

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS avatar_style VARCHAR(50) DEFAULT 'lorelei',
  ADD COLUMN IF NOT EXISTS avatar_seed VARCHAR(255),
  ADD COLUMN IF NOT EXISTS avatar_bg VARCHAR(16) DEFAULT 'ffd5dc';

-- ==============================================================================
-- Migration 008: Add PDF Resume Storage & Optional LinkedIn/GitHub Links
-- ==============================================================================
-- Stores uploaded PDF resumes as base64 in PostgreSQL so files survive
-- Render.com's ephemeral filesystem restarts. Preserves legacy resume_url column.

ALTER TABLE applications
  ADD COLUMN IF NOT EXISTS resume_pdf_name TEXT,
  ADD COLUMN IF NOT EXISTS resume_pdf_data TEXT,
  ADD COLUMN IF NOT EXISTS linkedin_url TEXT,
  ADD COLUMN IF NOT EXISTS github_url TEXT;

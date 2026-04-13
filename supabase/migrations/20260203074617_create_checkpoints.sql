/*
  # Checkpoints Management

  1. New Tables
    - `checkpoints`
      - `id` (uuid, primary key) - Unique checkpoint identifier
      - `event_id` (text, not null) - Event identifier this checkpoint belongs to
      - `name` (text, not null) - Checkpoint name (e.g., "VIP Entrance", "General Entry")
      - `area_type` (text, not null) - Type of area: 'event', 'session', 'zone'
      - `area_id` (text, nullable) - Specific area identifier for session/zone checkpoints
      - `participant_filter` (jsonb, default: {}) - Filter criteria for applicable participants
      - `actions_allowed` (text, not null) - Actions allowed: 'check_in', 'check_out', 'both'
      - `is_active` (boolean, default: true) - Whether checkpoint is active
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `checkpoints` table
    - Add policies for authenticated users to manage checkpoints
    - Add policies for anonymous users to view active checkpoints

  3. Indexes
    - Index on event_id for faster lookups
    - Index on area_type and area_id for filtering
*/

CREATE TABLE IF NOT EXISTS checkpoints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id text NOT NULL,
  name text NOT NULL,
  area_type text NOT NULL CHECK (area_type IN ('event', 'session', 'zone')),
  area_id text,
  participant_filter jsonb DEFAULT '{}'::jsonb,
  actions_allowed text NOT NULL CHECK (actions_allowed IN ('check_in', 'check_out', 'both')),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_checkpoints_event_id ON checkpoints(event_id);
CREATE INDEX IF NOT EXISTS idx_checkpoints_area ON checkpoints(area_type, area_id);
CREATE INDEX IF NOT EXISTS idx_checkpoints_active ON checkpoints(is_active) WHERE is_active = true;

-- Enable Row Level Security
ALTER TABLE checkpoints ENABLE ROW LEVEL SECURITY;

-- Policies for authenticated users
CREATE POLICY "Authenticated users can view checkpoints"
  ON checkpoints
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert checkpoints"
  ON checkpoints
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update checkpoints"
  ON checkpoints
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete checkpoints"
  ON checkpoints
  FOR DELETE
  TO authenticated
  USING (true);

-- Policies for anonymous users (for check-in kiosks)
CREATE POLICY "Anonymous users can view active checkpoints"
  ON checkpoints
  FOR SELECT
  TO anon
  USING (is_active = true);
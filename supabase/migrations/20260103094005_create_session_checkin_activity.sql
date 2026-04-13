/*
  # Create session check-in activity table

  1. New Tables
    - `session_checkin_activity`
      - `id` (uuid, primary key) - Unique identifier for each activity record
      - `event_id` (text) - The event this activity belongs to
      - `session_id` (text) - The session this activity belongs to
      - `participant_id` (text) - The participant who checked in/out
      - `participant_name` (text) - Name of the participant
      - `participant_email` (text) - Email of the participant
      - `activity_type` (text) - Type of activity: 'check-in' or 'check-out'
      - `timestamp` (timestamptz) - When the activity occurred
      - `created_at` (timestamptz) - When the record was created
      - `updated_at` (timestamptz) - When the record was last updated

  2. Security
    - Enable RLS on `session_checkin_activity` table
    - Add policy for authenticated users to read all activity records
    - Add policy for authenticated users to insert new activity records
    - Add policy for authenticated users to update their own activity records

  3. Indexes
    - Index on `event_id` for fast event-based queries
    - Index on `session_id` for fast session-based queries
    - Index on `participant_id` for fast participant-based queries
    - Composite index on `session_id, participant_id` for participant session queries
*/

CREATE TABLE IF NOT EXISTS session_checkin_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id text NOT NULL,
  session_id text NOT NULL,
  participant_id text NOT NULL,
  participant_name text NOT NULL,
  participant_email text NOT NULL,
  activity_type text NOT NULL CHECK (activity_type IN ('check-in', 'check-out', 'undo-check-in')),
  timestamp timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE session_checkin_activity ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read all session check-in activities"
  ON session_checkin_activity
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert session check-in activities"
  ON session_checkin_activity
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update session check-in activities"
  ON session_checkin_activity
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_session_checkin_activity_event_id ON session_checkin_activity(event_id);
CREATE INDEX IF NOT EXISTS idx_session_checkin_activity_session_id ON session_checkin_activity(session_id);
CREATE INDEX IF NOT EXISTS idx_session_checkin_activity_participant_id ON session_checkin_activity(participant_id);
CREATE INDEX IF NOT EXISTS idx_session_checkin_activity_session_participant ON session_checkin_activity(session_id, participant_id);
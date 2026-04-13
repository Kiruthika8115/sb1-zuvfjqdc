/*
  # Session Check-In Settings Table

  1. New Tables
    - `session_checkin_settings`
      - `id` (uuid, primary key)
      - `event_id` (text, unique) - Stores the event identifier
      - `enable_check_in` (boolean, default: true) - Enable/disable session check-in
      - `enable_check_out` (boolean, default: true) - Enable/disable session check-out
      - `auto_check_in_same_hall` (boolean, default: false) - Auto check-in for sessions in same hall
      - `allow_multiple_entry` (boolean, default: false) - Allow multiple entry for open door sessions
      - `allow_unpaid_check_in` (boolean, default: false) - Allow staff to check-in participants with unpaid orders
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `session_checkin_settings` table
    - Add policies for authenticated users to manage settings
*/

CREATE TABLE IF NOT EXISTS session_checkin_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id text UNIQUE NOT NULL,
  enable_check_in boolean DEFAULT true,
  enable_check_out boolean DEFAULT true,
  auto_check_in_same_hall boolean DEFAULT false,
  allow_multiple_entry boolean DEFAULT false,
  allow_unpaid_check_in boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE session_checkin_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view session check-in settings"
  ON session_checkin_settings
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert session check-in settings"
  ON session_checkin_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update session check-in settings"
  ON session_checkin_settings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete session check-in settings"
  ON session_checkin_settings
  FOR DELETE
  TO authenticated
  USING (true);
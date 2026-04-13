/*
  # Update Session Check-In Settings RLS Policies

  1. Changes
    - Drop existing RLS policies that require authentication
    - Create new policies that allow public access (anon users)
    - This enables the settings to be saved without authentication

  2. Security
    - Policies now allow anonymous users to perform all operations
    - Required since the application doesn't have authentication implemented yet
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can view session check-in settings" ON session_checkin_settings;
DROP POLICY IF EXISTS "Authenticated users can insert session check-in settings" ON session_checkin_settings;
DROP POLICY IF EXISTS "Authenticated users can update session check-in settings" ON session_checkin_settings;
DROP POLICY IF EXISTS "Authenticated users can delete session check-in settings" ON session_checkin_settings;

-- Create new policies for public access
CREATE POLICY "Public users can view session check-in settings"
  ON session_checkin_settings
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public users can insert session check-in settings"
  ON session_checkin_settings
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Public users can update session check-in settings"
  ON session_checkin_settings
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public users can delete session check-in settings"
  ON session_checkin_settings
  FOR DELETE
  TO public
  USING (true);
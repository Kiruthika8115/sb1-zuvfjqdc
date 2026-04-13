/*
  # Fix RLS policies for session check-in activity table
  
  1. Changes
    - Drop existing policies that require authentication
    - Add new policies that allow anonymous (anon) users
    - This is necessary because the app doesn't have authentication yet
  
  2. Security
    - Allow anon users to read all session check-in activities
    - Allow anon users to insert new session check-in activities
    - Allow anon users to update session check-in activities
    
  3. Notes
    - These policies can be tightened later when authentication is added
    - For now, anonymous access is needed for the app to function
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can read all session check-in activities" ON session_checkin_activity;
DROP POLICY IF EXISTS "Authenticated users can insert session check-in activities" ON session_checkin_activity;
DROP POLICY IF EXISTS "Authenticated users can update session check-in activities" ON session_checkin_activity;

-- Create new policies for anonymous users
CREATE POLICY "Allow anon users to read session check-in activities"
  ON session_checkin_activity
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow anon users to insert session check-in activities"
  ON session_checkin_activity
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anon users to update session check-in activities"
  ON session_checkin_activity
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);
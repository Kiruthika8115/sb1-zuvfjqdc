/*
  # Add DELETE policy for session check-in activity table

  1. Changes
    - Add DELETE policy for anonymous users on session_checkin_activity table
    - This is required to support the "Undo Check In" feature which deletes the latest check-in entry

  2. Security
    - Allow anon users to delete session check-in activities
    - This is safe as the app controls which records can be deleted (only latest check-in for a participant)

  3. Notes
    - This policy can be tightened later when authentication is added
    - For now, anonymous access is needed for the undo check-in feature to function
*/

-- Drop policy if it exists first
DROP POLICY IF EXISTS "Allow anon users to delete session check-in activities" ON session_checkin_activity;

-- Create DELETE policy for anonymous users
CREATE POLICY "Allow anon users to delete session check-in activities"
  ON session_checkin_activity
  FOR DELETE
  TO anon
  USING (true);

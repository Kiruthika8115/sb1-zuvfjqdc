/*
  # Add Allow Over Limit Check-In Setting

  1. Changes
    - Add `allow_over_limit_checkin` column to `session_checkin_settings` table
      - Type: boolean
      - Default: false
      - Description: Allow staff to check in participants above set attendee limit of the session

  2. Notes
    - This setting enables staff to bypass attendee capacity restrictions during check-in
    - When enabled, staff can check in participants even if the session has reached its attendee limit
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'session_checkin_settings' AND column_name = 'allow_over_limit_checkin'
  ) THEN
    ALTER TABLE session_checkin_settings 
    ADD COLUMN allow_over_limit_checkin boolean DEFAULT false;
  END IF;
END $$;

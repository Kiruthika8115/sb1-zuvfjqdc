/*
  # Add Allow Restricted Ticket Check-In Setting

  1. Changes
    - Add `allow_restricted_ticket_checkin` column to `session_checkin_settings` table
      - Type: boolean
      - Default: false
      - Description: Allow staff to check in participants of restricted ticket classes

  2. Notes
    - This setting enables staff to register and check in participants of restricted ticket classes on event day
    - When enabled, staff can check in participants with restricted ticket types during session check-in
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'session_checkin_settings' AND column_name = 'allow_restricted_ticket_checkin'
  ) THEN
    ALTER TABLE session_checkin_settings 
    ADD COLUMN allow_restricted_ticket_checkin boolean DEFAULT false;
  END IF;
END $$;

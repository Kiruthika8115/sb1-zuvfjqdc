/*
  # Add payment fields to session check-in activity table

  1. Changes
    - Add `payment_mode` (text) - Payment method used (e.g., 'card', 'cash', 'upi', 'bank-transfer', 'complimentary')
    - Add `payment_transaction_id` (text) - Payment transaction reference ID
    - Add `payment_notes` (text) - Additional payment notes or remarks

  2. Notes
    - These fields are optional and will only be populated when payment is recorded during check-in
    - Uses IF NOT EXISTS to prevent errors if columns already exist
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'session_checkin_activity' AND column_name = 'payment_mode'
  ) THEN
    ALTER TABLE session_checkin_activity ADD COLUMN payment_mode text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'session_checkin_activity' AND column_name = 'payment_transaction_id'
  ) THEN
    ALTER TABLE session_checkin_activity ADD COLUMN payment_transaction_id text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'session_checkin_activity' AND column_name = 'payment_notes'
  ) THEN
    ALTER TABLE session_checkin_activity ADD COLUMN payment_notes text;
  END IF;
END $$;

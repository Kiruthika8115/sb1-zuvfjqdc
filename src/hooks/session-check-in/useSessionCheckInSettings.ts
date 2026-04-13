import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export interface UseSessionCheckInSettingsProps {
  eventId?: string;
}

export const useSessionCheckInSettings = ({ eventId }: UseSessionCheckInSettingsProps) => {
  const [checkOutEnabled, setCheckOutEnabled] = useState(false);
  const [allowMultipleEntry, setAllowMultipleEntry] = useState(false);
  const [isLoadingSettings, setIsLoadingSettings] = useState(true);

  useEffect(() => {
    loadSettings();
  }, [eventId]);

  const loadSettings = async () => {
    if (!eventId) {
      setIsLoadingSettings(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('session_checkin_settings')
        .select('enable_check_out, allow_multiple_entry')
        .eq('event_id', eventId)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setCheckOutEnabled(data.enable_check_out);
        setAllowMultipleEntry(data.allow_multiple_entry);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoadingSettings(false);
    }
  };

  return {
    checkOutEnabled,
    allowMultipleEntry,
    isLoadingSettings,
    reloadSettings: loadSettings
  };
};

import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, Info } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SessionCheckInSettingsSlidePaneProps {
  eventId: string;
  onClose: () => void;
}

interface Settings {
  enable_check_in: boolean;
  enable_check_out: boolean;
  auto_check_in_same_hall: boolean;
  allow_multiple_entry: boolean;
  allow_unpaid_check_in: boolean;
  allow_over_limit_checkin: boolean;
  allow_restricted_ticket_checkin: boolean;
}

export const SessionCheckInSettingsSlidePane: React.FC<SessionCheckInSettingsSlidePaneProps> = ({
  eventId,
  onClose
}) => {
  const [settings, setSettings] = useState<Settings>({
    enable_check_in: false,
    enable_check_out: false,
    auto_check_in_same_hall: false,
    allow_multiple_entry: false,
    allow_unpaid_check_in: false,
    allow_over_limit_checkin: false,
    allow_restricted_ticket_checkin: false
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, [eventId]);

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('session_checkin_settings')
        .select('*')
        .eq('event_id', eventId)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setSettings({
          enable_check_in: data.enable_check_in,
          enable_check_out: data.enable_check_out,
          auto_check_in_same_hall: data.auto_check_in_same_hall,
          allow_multiple_entry: data.allow_multiple_entry,
          allow_unpaid_check_in: data.allow_unpaid_check_in,
          allow_over_limit_checkin: data.allow_over_limit_checkin,
          allow_restricted_ticket_checkin: data.allow_restricted_ticket_checkin
        });
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveSettings = async () => {
    setIsSaving(true);
    try {
      const { data: existingData } = await supabase
        .from('session_checkin_settings')
        .select('id')
        .eq('event_id', eventId)
        .maybeSingle();

      if (existingData) {
        const { error } = await supabase
          .from('session_checkin_settings')
          .update({
            ...settings,
            updated_at: new Date().toISOString()
          })
          .eq('event_id', eventId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('session_checkin_settings')
          .insert({
            event_id: eventId,
            ...settings
          });

        if (error) throw error;
      }

      onClose();
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleSetting = (key: keyof Settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const ToggleSwitch: React.FC<{ enabled: boolean; onChange: () => void }> = ({ enabled, onChange }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-[#4757f2]' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  const SettingItem: React.FC<{
    title: string;
    description: string;
    settingKey: keyof Settings;
    showWarning?: boolean;
    warningText?: string;
    showTooltip?: boolean;
    tooltipContent?: string;
  }> = ({ title, description, settingKey, showWarning = false, warningText, showTooltip = false, tooltipContent }) => {
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);

    return (
      <div className="px-6 py-5 bg-white">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-base font-semibold text-gray-900">
                {title}
              </h3>
              {showTooltip && tooltipContent && (
                <div className="relative">
                  <button
                    onMouseEnter={() => setIsTooltipVisible(true)}
                    onMouseLeave={() => setIsTooltipVisible(false)}
                    className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-500 hover:bg-gray-600 transition-colors"
                    type="button"
                  >
                    <Info size={14} className="text-white" />
                  </button>
                  {isTooltipVisible && (
                    <div className="absolute right-6 top-0 z-50 w-80 bg-gray-900 text-white text-sm rounded-lg shadow-lg p-4">
                      <div className="whitespace-pre-line leading-relaxed">
                        {tooltipContent}
                      </div>
                      <div className="absolute right-0 top-2 translate-x-1.5 w-3 h-3 bg-gray-900 transform rotate-45"></div>
                    </div>
                  )}
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {description}
            </p>
            {showWarning && warningText && (
              <>
                <div className="mt-3 h-px bg-gray-300"></div>
                <div className="mt-3 flex items-start gap-2">
                  <AlertTriangle size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {warningText}
                  </p>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center">
            <ToggleSwitch
              enabled={settings[settingKey]}
              onChange={() => toggleSetting(settingKey)}
            />
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <>
        <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>
        <div className="fixed top-0 right-0 h-full w-full max-w-3xl bg-white shadow-2xl z-50 flex items-center justify-center">
          <div className="text-gray-600">Loading settings...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>
      <div className="fixed top-0 right-0 h-full w-full max-w-3xl bg-white shadow-2xl z-50 flex flex-col">
        <div className="flex-shrink-0 px-8 py-6 border-b border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Session Check-In Settings</h2>
              <p className="text-sm text-gray-600">
                Configure check-in behavior for all sessions in this event
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="divide-y divide-gray-200">
            <SettingItem
              title="Session Check In"
              description="Capture check-in activity of participants who attend the sessions"
              settingKey="enable_check_in"
            />

            <SettingItem
              title="Session Check Out"
              description="Capture check-out activity of participants who attended the sessions"
              settingKey="enable_check_out"
              showWarning={true}
              warningText="Participants will automatically be checked out when check-in activity is recognized at a different event area"
            />

            <SettingItem
              title="Auto check-in participants for upcoming sessions in the same hall"
              description="Participants will automatically be checked in and out of sessions scheduled in the same hall"
              settingKey="auto_check_in_same_hall"
              showTooltip={true}
              tooltipContent="How this works?

Attendees who don't check out of a session and have no other check-in activity elsewhere in the event will be automatically checked into the next session 10 minutes after it starts."
            />

            <SettingItem
              title="Allow staff to check-in participants with unpaid session order"
              description="This option enables your staff to check in participants who are yet to pay for the session"
              settingKey="allow_unpaid_check_in"
            />

            <SettingItem
              title="Allow staff to check in participant above set attendee limit of the session"
              description="This option enables your staff to check in participants even when the session has reached its attendee capacity limit"
              settingKey="allow_over_limit_checkin"
            />

            <SettingItem
              title="Allow staff to check-in participants of restricted ticket classes"
              description="Enables your staff to register and check in participants of restricted ticket classes on event day"
              settingKey="allow_restricted_ticket_checkin"
            />
          </div>
        </div>

        <div className="flex-shrink-0 px-8 py-6 border-t border-gray-200">
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={saveSettings}
              disabled={isSaving}
              className="px-6 py-2.5 bg-[#4757f2] text-white rounded-lg hover:bg-[#3646d9] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

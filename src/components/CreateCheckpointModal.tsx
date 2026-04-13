import React, { useState, useEffect, useRef } from 'react';
import { X, DoorOpen, AlertCircle, ChevronDown, Search, Plus } from 'lucide-react';
import { Button } from './ui';

interface CreateCheckpointModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (checkpoint: CheckpointFormData) => void;
  eventId: string;
}

export interface CheckpointFormData {
  name: string;
  area_type: 'event' | 'session' | 'zone';
  area_id?: string;
  participant_filter: {
    all_participants: boolean;
    attendees?: string[];
    exhibitors?: string[];
    sponsors?: string[];
    speakers?: string[];
    individual_attendees?: string[];
    individual_speakers?: string[];
  };
  actions_allowed: 'check_in' | 'check_out' | 'both';
}

const ATTENDEE_OPTIONS = ['VIP', 'Elite', 'General Admission', 'FREE', 'Media/Press', 'Students'];
const EXHIBITOR_OPTIONS = ['Spotlight', 'High space', 'Platform'];
const SPONSOR_OPTIONS = ['Diamond', 'Gold', 'Silver', 'Food', 'Beverage', 'Attire'];
const SPEAKER_OPTIONS = ['All', 'Featured Speakers'];

interface ParticipantCategorySelectorProps {
  label: string;
  options: string[];
  selectedOptions: string[];
  isOpen: boolean;
  onToggle: () => void;
  onOptionToggle: (option: string) => void;
  showIndividualPicker?: boolean;
}

const ParticipantCategorySelector: React.FC<ParticipantCategorySelectorProps> = ({
  label,
  options,
  selectedOptions,
  isOpen,
  onToggle,
  onOptionToggle,
  showIndividualPicker
}) => {
  const [showIndividualSearch, setShowIndividualSearch] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && isOpen) {
        onToggle();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onToggle]);

  const getSelectedText = () => {
    if (selectedOptions.length === 0) return `Select ${label}`;
    if (selectedOptions.length === 1) return selectedOptions[0];
    return `${selectedOptions.length} ${label} selected`;
  };

  return (
    <div ref={dropdownRef}>
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
          {label}
        </label>
        {showIndividualPicker && (
          <button
            type="button"
            onClick={() => setShowIndividualSearch(!showIndividualSearch)}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            <Plus size={12} />
            Add Individual
          </button>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={onToggle}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-left bg-white hover:border-gray-400 transition-colors flex items-center justify-between"
        >
          <span className={selectedOptions.length === 0 ? 'text-gray-500' : 'text-gray-900'}>
            {getSelectedText()}
          </span>
          <ChevronDown
            size={16}
            className={`text-gray-400 transition-transform ${isOpen ? 'transform rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
            {options.map((option) => (
              <label
                key={option}
                className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm"
              >
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(option)}
                  onChange={() => onOptionToggle(option)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mr-2"
                />
                <span className="text-gray-900">{option}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {showIndividualSearch && showIndividualPicker && (
        <div className="mt-2 p-3 bg-white border border-gray-200 rounded-lg">
          <div className="relative mb-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input
              type="text"
              placeholder={`Search ${label.toLowerCase()} by name or email`}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <p className="text-xs text-gray-500 italic">
            Individual selection coming soon
          </p>
        </div>
      )}
    </div>
  );
};

export const CreateCheckpointModal: React.FC<CreateCheckpointModalProps> = ({
  isOpen,
  onClose,
  onSave,
  eventId
}) => {
  const [formData, setFormData] = useState<CheckpointFormData>({
    name: '',
    area_type: 'event',
    participant_filter: {
      all_participants: true,
      attendees: [],
      exhibitors: [],
      sponsors: [],
      speakers: []
    },
    actions_allowed: 'both'
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [openDropdowns, setOpenDropdowns] = useState<{ [key: string]: boolean }>({});

  const toggleOption = (category: 'attendees' | 'exhibitors' | 'sponsors' | 'speakers', option: string) => {
    const currentOptions = formData.participant_filter[category] || [];
    const newOptions = currentOptions.includes(option)
      ? currentOptions.filter(o => o !== option)
      : [...currentOptions, option];

    setFormData({
      ...formData,
      participant_filter: {
        ...formData.participant_filter,
        [category]: newOptions
      }
    });
  };

  const toggleDropdown = (category: string) => {
    setOpenDropdowns({
      ...openDropdowns,
      [category]: !openDropdowns[category]
    });
  };

  const handleSubmit = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Checkpoint name is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave(formData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      area_type: 'event',
      participant_filter: {
        all_participants: true,
        attendees: [],
        exhibitors: [],
        sponsors: [],
        speakers: []
      },
      actions_allowed: 'both'
    });
    setErrors({});
    setOpenDropdowns({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <DoorOpen size={20} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Create New Checkpoint</h2>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          <div className="space-y-6">
            {/* Checkpoint Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Checkpoint Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                placeholder="e.g., VIP Entrance, Main Entry, Speaker Gate"
                className={`w-full px-4 py-2.5 border ${
                  errors.name ? 'border-red-300' : 'border-gray-300'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm`}
                autoFocus
              />
              {errors.name && (
                <div className="flex items-center gap-1 mt-1.5 text-red-600 text-xs">
                  <AlertCircle size={12} />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            {/* Checkpoint Area */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Checkpoint Area <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, area_type: 'event' })}
                  className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-all ${
                    formData.area_type === 'event'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Event
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, area_type: 'session' })}
                  className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-all ${
                    formData.area_type === 'session'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                  disabled
                >
                  <div>Session/Hall</div>
                  <div className="text-xs font-normal text-gray-500 mt-0.5">Coming Soon</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, area_type: 'zone' })}
                  className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-all ${
                    formData.area_type === 'zone'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                  disabled
                >
                  <div>Zone</div>
                  <div className="text-xs font-normal text-gray-500 mt-0.5">Coming Soon</div>
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Define where this checkpoint will be used for check-in activities
              </p>
            </div>

            {/* Applicable Participants */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Applicable Participants <span className="text-red-500">*</span>
              </label>
              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="participants"
                    checked={formData.participant_filter.all_participants}
                    onChange={() =>
                      setFormData({
                        ...formData,
                        participant_filter: {
                          all_participants: true,
                          attendees: [],
                          exhibitors: [],
                          sponsors: [],
                          speakers: []
                        }
                      })
                    }
                    className="mt-0.5 w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">All Participants</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      Allow all registered attendees to check in through this checkpoint
                    </div>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="participants"
                    checked={!formData.participant_filter.all_participants}
                    onChange={() =>
                      setFormData({
                        ...formData,
                        participant_filter: {
                          ...formData.participant_filter,
                          all_participants: false
                        }
                      })
                    }
                    className="mt-0.5 w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">Choose specific participants</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      Select specific categories or individual participants for this checkpoint
                    </div>
                  </div>
                </label>
              </div>

              {/* Specific Participants Selection */}
              {!formData.participant_filter.all_participants && (
                <div className="mt-4 space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  {/* Attendees */}
                  <ParticipantCategorySelector
                    label="Attendees"
                    options={ATTENDEE_OPTIONS}
                    selectedOptions={formData.participant_filter.attendees || []}
                    isOpen={openDropdowns['attendees']}
                    onToggle={() => toggleDropdown('attendees')}
                    onOptionToggle={(option) => toggleOption('attendees', option)}
                    showIndividualPicker={true}
                  />

                  {/* Exhibitors */}
                  <ParticipantCategorySelector
                    label="Exhibitors"
                    options={EXHIBITOR_OPTIONS}
                    selectedOptions={formData.participant_filter.exhibitors || []}
                    isOpen={openDropdowns['exhibitors']}
                    onToggle={() => toggleDropdown('exhibitors')}
                    onOptionToggle={(option) => toggleOption('exhibitors', option)}
                  />

                  {/* Sponsors */}
                  <ParticipantCategorySelector
                    label="Sponsors"
                    options={SPONSOR_OPTIONS}
                    selectedOptions={formData.participant_filter.sponsors || []}
                    isOpen={openDropdowns['sponsors']}
                    onToggle={() => toggleDropdown('sponsors')}
                    onOptionToggle={(option) => toggleOption('sponsors', option)}
                  />

                  {/* Speakers */}
                  <ParticipantCategorySelector
                    label="Speakers"
                    options={SPEAKER_OPTIONS}
                    selectedOptions={formData.participant_filter.speakers || []}
                    isOpen={openDropdowns['speakers']}
                    onToggle={() => toggleDropdown('speakers')}
                    onOptionToggle={(option) => toggleOption('speakers', option)}
                    showIndividualPicker={true}
                  />
                </div>
              )}
            </div>

            {/* Actions Allowed */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Actions Allowed <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, actions_allowed: 'check_in' })}
                  className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-all ${
                    formData.actions_allowed === 'check_in'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Check In Only
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, actions_allowed: 'check_out' })}
                  className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-all ${
                    formData.actions_allowed === 'check_out'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Check Out Only
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, actions_allowed: 'both' })}
                  className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-all ${
                    formData.actions_allowed === 'both'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Both
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Control what actions can be performed at this checkpoint
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0 bg-gray-50">
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Create Checkpoint
          </Button>
        </div>
      </div>
    </div>
  );
};

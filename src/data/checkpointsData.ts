export interface Checkpoint {
  id: string;
  event_id: string;
  name: string;
  area_type: 'event' | 'session' | 'zone';
  area_name?: string;
  participant_filter: {
    all_participants: boolean;
    attendees?: string[];
    exhibitors?: string[];
    sponsors?: string[];
    speakers?: string[];
  };
  actions_allowed: 'check_in' | 'check_out' | 'both';
  associated_kiosk?: string;
  is_active: boolean;
  created_at: string;
}

export const checkpointsData: Checkpoint[] = [
  {
    id: 'cp-1',
    event_id: 'evt-1',
    name: 'Main Entrance',
    area_type: 'event',
    area_name: 'Event Level',
    participant_filter: {
      all_participants: true
    },
    actions_allowed: 'both',
    associated_kiosk: 'Kiosk A1',
    is_active: true,
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 'cp-2',
    event_id: 'evt-1',
    name: 'VIP Entrance',
    area_type: 'event',
    area_name: 'Event Level',
    participant_filter: {
      all_participants: false,
      attendees: ['VIP', 'Elite']
    },
    actions_allowed: 'check_in',
    associated_kiosk: 'Kiosk B2',
    is_active: true,
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 'cp-3',
    event_id: 'evt-1',
    name: 'Speaker Check-In',
    area_type: 'event',
    area_name: 'Event Level',
    participant_filter: {
      all_participants: false,
      speakers: ['All', 'Featured Speakers']
    },
    actions_allowed: 'both',
    associated_kiosk: 'Kiosk C3',
    is_active: true,
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 'cp-4',
    event_id: 'evt-1',
    name: 'Exhibition Hall Gate',
    area_type: 'zone',
    area_name: 'Exhibition Zone',
    participant_filter: {
      all_participants: false,
      exhibitors: ['Spotlight', 'High space', 'Platform'],
      sponsors: ['Diamond', 'Gold']
    },
    actions_allowed: 'both',
    is_active: true,
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 'cp-5',
    event_id: 'evt-1',
    name: 'Workshop Room A',
    area_type: 'session',
    area_name: 'AI & Machine Learning Workshop',
    participant_filter: {
      all_participants: false,
      attendees: ['VIP', 'Elite', 'General Admission']
    },
    actions_allowed: 'check_in',
    associated_kiosk: 'Kiosk D4',
    is_active: true,
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 'cp-6',
    event_id: 'evt-1',
    name: 'Networking Lounge',
    area_type: 'zone',
    area_name: 'Networking Zone',
    participant_filter: {
      all_participants: false,
      attendees: ['VIP', 'Elite'],
      speakers: ['All']
    },
    actions_allowed: 'both',
    is_active: false,
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 'cp-7',
    event_id: 'evt-1',
    name: 'Media Center',
    area_type: 'event',
    area_name: 'Event Level',
    participant_filter: {
      all_participants: false,
      attendees: ['Media/Press']
    },
    actions_allowed: 'check_in',
    associated_kiosk: 'Kiosk E5',
    is_active: true,
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 'cp-8',
    event_id: 'evt-1',
    name: 'Student Entrance',
    area_type: 'event',
    area_name: 'Event Level',
    participant_filter: {
      all_participants: false,
      attendees: ['Students', 'FREE']
    },
    actions_allowed: 'both',
    is_active: true,
    created_at: '2024-01-15T08:00:00Z'
  }
];

export type EventStatus = 'running' | 'live' | 'draft' | 'past' | 'cancelled' | 'trash';

export interface Event {
  id: string;
  name: string;
  status: EventStatus;
  imageUrl: string;
  startDate: string;
  endDate: string;
  location: string;
  attendeeCount: number;
  revenue: number;
  description: string;
}

export interface Space {
  id: string;
  name: string;
  description: string;
}

import { Event, Space } from '../types';

export const spaces: Space[] = [
  {
    id: 'space-1',
    name: 'Tech Events Inc.',
    description: 'Technology and innovation events'
  },
  {
    id: 'space-2',
    name: 'Corporate Conferences',
    description: 'Professional business events'
  },
  {
    id: 'space-3',
    name: 'Community Gatherings',
    description: 'Local community events and meetups'
  }
];

export const events: Event[] = [
  {
    id: 'evt-1',
    name: 'Annual Tech Summit 2025',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
    startDate: '2025-03-15',
    endDate: '2025-03-17',
    location: 'San Francisco Convention Center',
    attendeeCount: 2500,
    revenue: 375000,
    description: 'The largest technology conference of the year featuring industry leaders and innovative startups'
  },
  {
    id: 'evt-2',
    name: 'Digital Marketing Workshop',
    status: 'running',
    imageUrl: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=600&fit=crop',
    startDate: '2025-04-10',
    endDate: '2025-04-12',
    location: 'Virtual Event',
    attendeeCount: 450,
    revenue: 45000,
    description: 'Learn the latest digital marketing strategies from industry experts'
  },
  {
    id: 'evt-3',
    name: 'Product Launch Event',
    status: 'draft',
    imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop',
    startDate: '2025-05-20',
    endDate: '2025-05-20',
    location: 'New York City',
    attendeeCount: 0,
    revenue: 0,
    description: 'Exclusive product launch event for our latest innovation'
  },
  {
    id: 'evt-4',
    name: 'Leadership Conference 2024',
    status: 'past',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop',
    startDate: '2024-11-05',
    endDate: '2024-11-07',
    location: 'Chicago Conference Hall',
    attendeeCount: 1800,
    revenue: 540000,
    description: 'Executive leadership training and networking event'
  },
  {
    id: 'evt-5',
    name: 'Startup Pitch Competition',
    status: 'running',
    imageUrl: 'https://images.unsplash.com/photo-1559223607-c558c7e24ad8?w=800&h=600&fit=crop',
    startDate: '2025-03-25',
    endDate: '2025-03-25',
    location: 'Austin Tech Hub',
    attendeeCount: 300,
    revenue: 15000,
    description: 'Emerging startups compete for funding and mentorship'
  },
  {
    id: 'evt-6',
    name: 'Summer Music Festival',
    status: 'cancelled',
    imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop',
    startDate: '2025-07-15',
    endDate: '2025-07-17',
    location: 'Central Park',
    attendeeCount: 0,
    revenue: 0,
    description: 'Three-day outdoor music festival'
  },
  {
    id: 'evt-7',
    name: 'AI & Machine Learning Summit',
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop',
    startDate: '2025-03-20',
    endDate: '2025-03-22',
    location: 'Seattle Convention Center',
    attendeeCount: 3200,
    revenue: 640000,
    description: 'Exploring the future of artificial intelligence and machine learning'
  },
  {
    id: 'evt-8',
    name: 'Networking Mixer',
    status: 'draft',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop',
    startDate: '2025-06-10',
    endDate: '2025-06-10',
    location: 'Downtown Hotel',
    attendeeCount: 0,
    revenue: 0,
    description: 'Professional networking event for business leaders'
  },
  {
    id: 'evt-9',
    name: 'Healthcare Innovation Forum',
    status: 'past',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    startDate: '2024-10-12',
    endDate: '2024-10-14',
    location: 'Boston Medical Center',
    attendeeCount: 1200,
    revenue: 360000,
    description: 'Innovations in healthcare technology and patient care'
  },
  {
    id: 'evt-10',
    name: 'Charity Gala',
    status: 'trash',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop',
    startDate: '2025-08-20',
    endDate: '2025-08-20',
    location: 'Grand Ballroom',
    attendeeCount: 0,
    revenue: 0,
    description: 'Annual charity fundraising gala'
  }
];

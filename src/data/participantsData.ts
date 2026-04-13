export interface Participant {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  orderNumber: string;
  ticketOrderNumber: string;
  ticketClass: string;
  status?: 'checked-in' | 'paid' | 'event-in';
  paymentStatus?: 'paid' | 'pending';
  ticketPendingAmount?: number;
  checkInTime?: string;
  checkOutTime?: string;
  lastCheckInAction?: 'register-and-check-in' | 'check-in-only';
}

export const mockParticipants: Participant[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    orderNumber: 'ORD-2025-001',
    ticketOrderNumber: 'TKT-2025-001',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'paid'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    orderNumber: 'ORD-2025-002',
    ticketOrderNumber: 'TKT-2025-002',
    ticketClass: 'VIP',
    status: 'event-in',
    paymentStatus: 'paid',
    checkInTime: '09:15 AM',
    checkOutTime: '10:30 AM'
  },
  {
    id: '3',
    name: 'Emma Williams',
    email: 'emma.williams@example.com',
    orderNumber: 'ORD-2025-003',
    ticketOrderNumber: 'TKT-2025-003',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'pending',
    ticketPendingAmount: 150
  },
  {
    id: '4',
    name: 'James Rodriguez',
    email: 'james.rodriguez@example.com',
    orderNumber: 'ORD-2025-004',
    ticketOrderNumber: 'TKT-2025-004',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:45 AM'
  },
  {
    id: '5',
    name: 'Olivia Martinez',
    email: 'olivia.martinez@example.com',
    orderNumber: 'ORD-2025-005',
    ticketOrderNumber: 'TKT-2025-005',
    ticketClass: 'Elite',
    status: 'paid',
    paymentStatus: 'pending',
    ticketPendingAmount: 250
  },
  {
    id: '6',
    name: 'David Kim',
    email: 'david.kim@example.com',
    orderNumber: 'ORD-2025-006',
    ticketOrderNumber: 'TKT-2025-006',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:30 AM'
  },
  {
    id: '7',
    name: 'Sophia Anderson',
    email: 'sophia.anderson@example.com',
    orderNumber: 'ORD-2025-007',
    ticketOrderNumber: 'TKT-2025-007',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'pending',
    checkInTime: '09:00 AM',
    checkOutTime: '09:45 AM'
  },
  {
    id: '8',
    name: 'Robert Taylor',
    email: 'robert.taylor@example.com',
    orderNumber: 'ORD-2025-008',
    ticketOrderNumber: 'TKT-2025-008',
    ticketClass: 'General Admission'
  },
  {
    id: '9',
    name: 'Jennifer Lee',
    email: 'jennifer.lee@example.com',
    orderNumber: 'ORD-2025-009',
    ticketOrderNumber: 'TKT-2025-009',
    ticketClass: 'VIP'
  },
  {
    id: '10',
    name: 'Daniel White',
    email: 'daniel.white@example.com',
    orderNumber: 'ORD-2025-010',
    ticketOrderNumber: 'TKT-2025-010',
    ticketClass: 'Early Bird',
    paymentStatus: 'pending',
    ticketPendingAmount: 100
  },
  {
    id: '11',
    name: 'Lisa Brown',
    email: 'lisa.brown@example.com',
    orderNumber: 'ORD-2025-011',
    ticketOrderNumber: 'TKT-2025-011',
    ticketClass: 'General Admission'
  },
  {
    id: '12',
    name: 'Kevin Zhang',
    email: 'kevin.zhang@example.com',
    orderNumber: 'ORD-2025-012',
    ticketOrderNumber: 'TKT-2025-012',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:15 AM'
  },
  {
    id: '13',
    name: 'Amanda Foster',
    email: 'amanda.foster@example.com',
    orderNumber: 'ORD-2025-013',
    ticketOrderNumber: 'TKT-2025-013',
    ticketClass: 'Elite',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:50 AM',
    checkOutTime: '10:15 AM'
  },
  {
    id: '14',
    name: 'Marcus Thompson',
    email: 'marcus.thompson@example.com',
    orderNumber: 'ORD-2025-014',
    ticketOrderNumber: 'TKT-2025-014',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'paid'
  },
  {
    id: '15',
    name: 'Rachel Green',
    email: 'rachel.green@example.com',
    orderNumber: 'ORD-2025-015',
    ticketOrderNumber: 'TKT-2025-015',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'pending',
    ticketPendingAmount: 200,
    checkInTime: '09:10 AM'
  },
  {
    id: '16',
    name: 'Nathan Parker',
    email: 'nathan.parker@example.com',
    orderNumber: 'ORD-2025-016',
    ticketOrderNumber: 'TKT-2025-016',
    ticketClass: 'Early Bird'
  },
  {
    id: '17',
    name: 'Jessica Turner',
    email: 'jessica.turner@example.com',
    orderNumber: 'ORD-2025-017',
    ticketOrderNumber: 'TKT-2025-017',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:20 AM',
    checkOutTime: '10:00 AM'
  },
  {
    id: '18',
    name: 'Christopher Davis',
    email: 'christopher.davis@example.com',
    orderNumber: 'ORD-2025-018',
    ticketOrderNumber: 'TKT-2025-018',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:35 AM'
  },
  {
    id: '19',
    name: 'Monica Garcia',
    email: 'monica.garcia@example.com',
    orderNumber: 'ORD-2025-019',
    ticketOrderNumber: 'TKT-2025-019',
    ticketClass: 'Elite',
    status: 'paid',
    paymentStatus: 'pending',
    ticketPendingAmount: 175
  },
  {
    id: '20',
    name: 'Brandon Wilson',
    email: 'brandon.wilson@example.com',
    orderNumber: 'ORD-2025-020',
    ticketOrderNumber: 'TKT-2025-020',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '09:05 AM'
  },
  {
    id: '21',
    name: 'Ashley Cooper',
    email: 'ashley.cooper@example.com',
    orderNumber: 'ORD-2025-021',
    ticketOrderNumber: 'TKT-2025-021',
    ticketClass: 'VIP'
  },
  {
    id: '22',
    name: 'Tyler Morgan',
    email: 'tyler.morgan@example.com',
    orderNumber: 'ORD-2025-022',
    ticketOrderNumber: 'TKT-2025-022',
    ticketClass: 'Early Bird',
    status: 'paid',
    paymentStatus: 'pending',
    ticketPendingAmount: 125,
    checkInTime: '08:40 AM',
    checkOutTime: '09:50 AM'
  },
  {
    id: '23',
    name: 'Nicole Hughes',
    email: 'nicole.hughes@example.com',
    orderNumber: 'ORD-2025-023',
    ticketOrderNumber: 'TKT-2025-023',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:55 AM'
  },
  {
    id: '24',
    name: 'Ryan Bennett',
    email: 'ryan.bennett@example.com',
    orderNumber: 'ORD-2025-024',
    ticketOrderNumber: 'TKT-2025-024',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'paid'
  },
  {
    id: '25',
    name: 'Laura Mitchell',
    email: 'laura.mitchell@example.com',
    orderNumber: 'ORD-2025-025',
    ticketOrderNumber: 'TKT-2025-025',
    ticketClass: 'Elite'
  },
  {
    id: '26',
    name: 'Eric Powell',
    email: 'eric.powell@example.com',
    orderNumber: 'ORD-2025-026',
    ticketOrderNumber: 'TKT-2025-026',
    ticketClass: 'General Admission',
    status: 'paid',
    paymentStatus: 'pending',
    ticketPendingAmount: 180,
    checkInTime: '09:20 AM'
  },
  {
    id: '27',
    name: 'Megan Sanders',
    email: 'megan.sanders@example.com',
    orderNumber: 'ORD-2025-027',
    ticketOrderNumber: 'TKT-2025-027',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '08:25 AM',
    checkOutTime: '10:20 AM'
  },
  {
    id: '28',
    name: 'Gregory Hayes',
    email: 'gregory.hayes@example.com',
    orderNumber: 'ORD-2025-028',
    ticketOrderNumber: 'TKT-2025-028',
    ticketClass: 'Early Bird',
    status: 'paid',
    paymentStatus: 'paid',
    checkInTime: '09:12 AM'
  },
  {
    id: '29',
    name: 'Victoria Reed',
    email: 'victoria.reed@example.com',
    orderNumber: 'ORD-2025-029',
    ticketOrderNumber: 'TKT-2025-029',
    ticketClass: 'General Admission'
  },
  {
    id: '30',
    name: 'Patrick Russell',
    email: 'patrick.russell@example.com',
    orderNumber: 'ORD-2025-030',
    ticketOrderNumber: 'TKT-2025-030',
    ticketClass: 'VIP',
    status: 'paid',
    paymentStatus: 'pending',
    ticketPendingAmount: 220
  }
];

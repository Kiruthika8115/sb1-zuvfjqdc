export interface SessionCheckIn {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  date: string;
  startTime: string;
  endTime: string;
  hall: string;
  checkedIn: number;
  capacity: number;
  attended: number;
  registered?: number;
  yetToCheckIn?: number;
  registrationRequired: boolean;
  registrationPrice: number | null;
  availableForAll: boolean;
  allowedTicketClasses?: string[];
}

export const sessionCheckIns: SessionCheckIn[] = [
  {
    id: 'session-1',
    title: 'Opening Keynote: Future of Healthcare',
    category: 'Medicine',
    categoryColor: 'green',
    date: 'Mon Dec 01, 2025',
    startTime: '08:00 AM',
    endTime: '08:30 AM',
    hall: 'Hall A',
    checkedIn: 89,
    capacity: 100,
    attended: 89,
    yetToCheckIn: 11,
    registrationRequired: false,
    registrationPrice: null,
    availableForAll: true
  },
  {
    id: 'session-2',
    title: 'AI powering surgical equipments future',
    category: 'Artificial Intelligence',
    categoryColor: 'red',
    date: 'Mon Dec 01, 2025',
    startTime: '08:00 AM',
    endTime: '08:30 AM',
    hall: 'Hall B',
    checkedIn: 30,
    capacity: 100,
    attended: 30,
    registered: 45,
    registrationRequired: true,
    registrationPrice: null,
    availableForAll: true
  },
  {
    id: 'session-3',
    title: 'Advancements in minimally invasive surgical procedures',
    category: 'Surgical',
    categoryColor: 'purple',
    date: 'Mon Dec 01, 2025',
    startTime: '08:00 AM',
    endTime: '08:30 AM',
    hall: 'Hall C',
    checkedIn: 0,
    capacity: 100,
    attended: 0,
    registered: 25,
    registrationRequired: true,
    registrationPrice: 50,
    availableForAll: true
  },
  {
    id: 'session-4',
    title: 'Digital transformation in patient care',
    category: 'Technology',
    categoryColor: 'blue',
    date: 'Mon Dec 01, 2025',
    startTime: '09:00 AM',
    endTime: '10:00 AM',
    hall: 'Hall A',
    checkedIn: 45,
    capacity: 150,
    attended: 45,
    registered: 78,
    registrationRequired: true,
    registrationPrice: 75,
    availableForAll: false,
    allowedTicketClasses: ['VIP', 'Elite']
  },
  {
    id: 'session-5',
    title: 'Genomics and personalized medicine',
    category: 'Medicine',
    categoryColor: 'green',
    date: 'Mon Dec 01, 2025',
    startTime: '10:30 AM',
    endTime: '11:30 AM',
    hall: 'Hall B',
    checkedIn: 67,
    capacity: 100,
    attended: 67,
    yetToCheckIn: 33,
    registrationRequired: false,
    registrationPrice: null,
    availableForAll: false,
    allowedTicketClasses: ['VIP']
  },
  {
    id: 'session-6',
    title: 'Hands-on Workshop: Medical Device Innovation',
    category: 'Technology',
    categoryColor: 'blue',
    date: 'Mon Dec 01, 2025',
    startTime: '02:00 PM',
    endTime: '04:00 PM',
    hall: 'Hall C',
    checkedIn: 15,
    capacity: 30,
    attended: 15,
    registered: 28,
    registrationRequired: true,
    registrationPrice: null,
    availableForAll: false,
    allowedTicketClasses: ['VIP', 'General Admission']
  }
];

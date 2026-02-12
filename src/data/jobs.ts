export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Internship';
  category: string;
  salary: string;
  postedAt: string;
  description: string;
  logo?: string;
}

export const JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer (React)',
    company: 'Gebeya Inc.',
    location: 'Addis Ababa (Bole)',
    type: 'Full-time',
    category: 'IT & Software',
    salary: '45,000 - 65,000 ETB',
    postedAt: '2 hours ago',
    description: 'We are looking for a Senior React Developer to join our growing team in Addis Ababa. You will be responsible for building high-quality web applications...',
  },
  {
    id: '2',
    title: 'Marketing Specialist',
    company: 'Safaricom Ethiopia',
    location: 'Addis Ababa',
    type: 'Full-time',
    category: 'Marketing',
    salary: 'Competitive',
    postedAt: '5 hours ago',
    description: 'Join the fastest growing telecom in Ethiopia. We are looking for a creative marketing specialist to lead our digital campaigns.',
  },
  {
    id: '3',
    title: 'Civil Engineer',
    company: 'Ovid Construction',
    location: 'Dire Dawa',
    type: 'Contract',
    category: 'Engineering',
    salary: '35,000 ETB',
    postedAt: '1 day ago',
    description: 'Oversee construction projects in Dire Dawa. Must have at least 5 years of experience in structural engineering.',
  },
  {
    id: '4',
    title: 'Junior Accountant',
    company: 'Bank of Abyssinia',
    location: 'Hawassa',
    type: 'Full-time',
    category: 'Finance',
    salary: '18,000 ETB',
    postedAt: '1 day ago',
    description: 'Process financial transactions and maintain accurate records for our Hawassa branch.',
  },
  {
    id: '5',
    title: 'Human Resources Manager',
    company: 'CBE (Commercial Bank of Ethiopia)',
    location: 'Addis Ababa',
    type: 'Full-time',
    category: 'Management',
    salary: 'Confidential',
    postedAt: '3 days ago',
    description: 'Lead the HR department for one of the largest financial institutions in East Africa.',
  },
  {
    id: '6',
    title: 'Content Creator (Amharic/English)',
    company: 'KANA TV',
    location: 'Addis Ababa',
    type: 'Part-time',
    category: 'Media',
    salary: '15,000 ETB',
    postedAt: '4 days ago',
    description: 'Help us create engaging content for our digital platforms in both Amharic and English.',
  },
];
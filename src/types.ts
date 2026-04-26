export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: string;
  description: string;
  postedAt: string;
  logoColor: string;
  skills: string[];
}

export interface UserProfile {
  name: string;
  skills: string[];
  role: string;
}

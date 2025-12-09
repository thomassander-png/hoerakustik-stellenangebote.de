export enum JobType {
  FULL_TIME = 'Vollzeit',
  PART_TIME = 'Teilzeit',
  APPRENTICESHIP = 'Ausbildung',
  FREELANCE = 'Freiberuflich'
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  salaryRange?: string;
  postedAt: string;
  description: string;
  tags: string[];
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
export type Role = 'senior' | 'helper';

export type PosterKind = 'senior' | 'family';

export type TaskType = 'wolontariat' | 'wynagrodzenie';

export type TaskStatus = 'otwarte' | 'w_trakcie' | 'zakonczone';

export interface Helper {
  id: string;
  name: string;
  school: string;
  bio: string;
  completedTasks: number;
  verifications: string[];
  initials: string;
}

export interface Offer {
  helperId: string;
  message: string;
  submittedLabel: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  district: string;
  taskType: TaskType;
  reward: number | null;
  posterName: string;
  posterKind: PosterKind;
  posterAgeNote: string | null;
  posterForName: string | null;
  preferredTime: string;
  status: TaskStatus;
  acceptedHelperId: string | null;
  offers: Offer[];
  contactPhone: string;
  contactAddress: string;
  createdAtLabel: string;
  mine: boolean;
}

export interface Filters {
  search: string;
  category: string;
  district: string;
  taskType: 'wszystkie' | 'wolontariat' | 'wynagrodzenie';
}

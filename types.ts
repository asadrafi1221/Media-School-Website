export interface Rule {
  id: number;
  title: string;
  description: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface LeaderboardBenefit {
  title: string;
  description: string;
}

export interface LikeCriteria {
  category: 'Do' | 'Dont';
  items: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
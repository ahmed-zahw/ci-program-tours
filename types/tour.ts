export interface Tour {
  id: string;
  name: string;
  description: string;
  duration: number; // in days
  price: number;
  location: string;
  image: string;
  maxGroupSize: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
}

export type ToolCategory = 'student' | 'writer' | 'image' | 'utility';

export interface ResultState {
  isLoading: boolean;
  output: string;
  error: string | null;
  imageUrl?: string;
}

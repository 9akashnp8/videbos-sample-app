import { User } from './user.model';

export interface Project {
  id: number;
  name: string;
  description: string;
  color: string;
  identifier: string;
  created_by: User;
  members: User[];
  task_count: number;
  created_at: string;
  updated_at: string;
}

export interface CreateProjectPayload {
  name: string;
  description: string;
  color: string;
  identifier: string;
  member_ids?: number[];
}

export const PROJECT_COLORS = [
  { hex: '#6366F1', name: 'Indigo' },
  { hex: '#8B5CF6', name: 'Violet' },
  { hex: '#EC4899', name: 'Pink' },
  { hex: '#EF4444', name: 'Red' },
  { hex: '#F59E0B', name: 'Amber' },
  { hex: '#10B981', name: 'Emerald' },
  { hex: '#06B6D4', name: 'Cyan' },
  { hex: '#3B82F6', name: 'Blue' },
] as const;

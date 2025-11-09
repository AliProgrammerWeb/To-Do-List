export interface Todo {
  id: number;
  title: string;
  description?: string | undefined;
  dueDate?: string | null;
  completed: boolean;
}

export type TaskPriority = 'low' | 'medium' | 'high';

export type Task = {
  id: number;
  title: string;
  notes: string;
  dueDate: string;
  priority: TaskPriority;
  completed: boolean;
};

export type NewTaskInput = {
  title: string;
  notes: string;
  dueDate: string;
  priority: TaskPriority;
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: 'Prepare mobile UI slides',
    notes: 'Review navigation patterns, touch targets, and gesture feedback examples for class.',
    dueDate: 'Today',
    priority: 'high',
    completed: false,
  },
  {
    id: 2,
    title: 'Buy groceries for dinner',
    notes: 'Tomatoes, pasta, olive oil, garlic, and fresh herbs from the market.',
    dueDate: 'Tomorrow',
    priority: 'medium',
    completed: false,
  },
  {
    id: 3,
    title: 'Practice TypeScript generics',
    notes: 'Complete three typed Context and FlatList exercises without using any.',
    dueDate: 'Friday',
    priority: 'medium',
    completed: true,
  },
  {
    id: 4,
    title: 'Call family in the evening',
    notes: 'Catch up and share plans for the weekend.',
    dueDate: 'Sunday',
    priority: 'low',
    completed: false,
  },
];

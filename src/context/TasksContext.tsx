import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { INITIAL_TASKS } from '../data/tasks';
import type { NewTaskInput, Task } from '../data/tasks';

type TasksContextValue = {
  tasks: Task[];
  addTask: (input: NewTaskInput) => Task;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
  getTaskById: (id: number) => Task | undefined;
};

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

type TasksProviderProps = {
  children: ReactNode;
};

export function TasksProvider({ children }: TasksProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const addTask = (input: NewTaskInput): Task => {
    const nextId = tasks.reduce((max, task) => (task.id > max ? task.id : max), 0) + 1;
    const created: Task = {
      id: nextId,
      title: input.title.trim(),
      notes: input.notes.trim(),
      dueDate: input.dueDate.trim() || 'No due date',
      priority: input.priority,
      completed: false,
    };

    setTasks((prev) => [created, ...prev]);
    return created;
  };

  const deleteTask = (id: number): void => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleTask = (id: number): void => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const getTaskById = (id: number): Task | undefined => {
    return tasks.find((task) => task.id === id);
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        getTaskById,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used inside a TasksProvider');
  }
  return context;
}

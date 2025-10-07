export type Priority = "High" | "Medium" | "Low";

export type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  createdAt: string;
};

export type CreateTaskDto = Omit<Task, "id"> &
  Partial<Pick<Task, "completed" | "createdAt">>;
export type UpdateTaskDto = Omit<Task, "id" | "createdAt">;

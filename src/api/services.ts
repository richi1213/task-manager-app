import type { CreateTaskDto, Task, UpdateTaskDto } from "../types/task";
import { apiClient } from "./client";

export async function getTasks(): Promise<Task[]> {
  try {
    const response = await apiClient.get<Task[]>("/tasks");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch tasks:", error);
    throw error;
  }
}

export async function getTask(id: number): Promise<Task> {
  try {
    const response = await apiClient.get<Task>(`/tasks/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch task with id ${id}:`, error);
    throw error;
  }
}

export async function createTask(task: CreateTaskDto): Promise<Task> {
  try {
    // await new Promise((resolve) => setTimeout(resolve, 2000));
    const taskWithDefaults = {
      ...task,
      createdAt: new Date().toISOString(),
    };
    const response = await apiClient.post<Task>("/tasks", taskWithDefaults);
    return response.data;
  } catch (error) {
    console.error("Failed to create task:", error);
    throw error;
  }
}

export async function updateTask(
  id: number,
  task: UpdateTaskDto,
): Promise<Task> {
  try {
    const response = await apiClient.put<Task>(`/tasks/${id}`, task);
    return response.data;
  } catch (error) {
    console.error(`Failed to update task with id ${id}:`, error);
    throw error;
  }
}

export async function patchTask(
  id: number,
  updates: Partial<UpdateTaskDto>,
): Promise<Task> {
  try {
    const response = await apiClient.patch<Task>(`/tasks/${id}`, updates);
    return response.data;
  } catch (error) {
    console.error(`Failed to patch task with id ${id}:`, error);
    throw error;
  }
}

export async function deleteTask(id: number): Promise<void> {
  try {
    await apiClient.delete(`/tasks/${id}`);
  } catch (error) {
    console.error(`Failed to delete task with id ${id}:`, error);
    throw error;
  }
}

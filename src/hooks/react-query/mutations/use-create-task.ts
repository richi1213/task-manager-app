import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../enums/query-keys";
import { createTask } from "../../../api/services";
import type { CreateTaskDto, Task } from "../../../types/task";
import { useToast } from "../../../context/toast-context";

export const useCreateTask = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (taskData: CreateTaskDto) => createTask(taskData),

    onMutate: async (newTask) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.TASKS] });

      const previousTasks = queryClient.getQueryData<Task[]>([
        QUERY_KEYS.TASKS,
      ]);

      if (previousTasks) {
        queryClient.setQueryData<Task[]>(
          [QUERY_KEYS.TASKS],
          [
            ...previousTasks,
            {
              id: Math.random(),
              ...newTask,
              completed: false,
              createdAt: new Date().toISOString(),
            },
          ],
        );
      }

      return { previousTasks };
    },

    onError: (_error, _newTask, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData([QUERY_KEYS.TASKS], context.previousTasks);
      }
      showToast("Failed to create task. Please try again.", "error");
    },

    onSuccess: () => {
      showToast("Task created successfully!", "success");
      onSuccess?.();
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
    },
  });
};

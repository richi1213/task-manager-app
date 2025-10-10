import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../enums/query-keys";
import { updateTask } from "../../../api/services";
import type { UpdateTaskDto, Task } from "../../../types/task";
import { useToast } from "../../../context/toast-context";

export const useUpdateTask = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: ({ id, taskData }: { id: number; taskData: UpdateTaskDto }) =>
      updateTask(id, taskData),

    onMutate: async ({ id, taskData }) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.TASKS] });

      const previousTasks = queryClient.getQueryData<Task[]>([
        QUERY_KEYS.TASKS,
      ]);

      if (previousTasks) {
        queryClient.setQueryData<Task[]>(
          [QUERY_KEYS.TASKS],
          previousTasks.map((task) => {
            if (task.id === id) {
              return { ...task, ...taskData };
            }
            return task;
          }),
        );
      }

      onSuccess?.();

      return { previousTasks };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData([QUERY_KEYS.TASKS], context.previousTasks);
      }
      showToast("Failed to update task. Please try again.", "error");
    },

    onSuccess: () => {
      showToast("Task updated successfully!", "success");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
    },
  });
};

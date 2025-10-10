import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../enums/query-keys";
import { deleteTask } from "../../../api/services";
import type { Task } from "../../../types/task";
import { useToast } from "../../../context/toast-context";

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (id: number) => deleteTask(id),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.TASKS] });

      const previousTasks = queryClient.getQueryData<Task[]>([
        QUERY_KEYS.TASKS,
      ]);

      if (previousTasks) {
        queryClient.setQueryData<Task[]>(
          [QUERY_KEYS.TASKS],
          previousTasks.filter((task) => task.id !== id),
        );
      }

      return { previousTasks };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData([QUERY_KEYS.TASKS], context.previousTasks);
      }
      showToast("Failed to delete task. Please try again.", "error");
    },

    onSuccess: () => {
      showToast("Task deleted successfully!", "success");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASKS] });
    },
  });
};

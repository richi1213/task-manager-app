import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../enums/query-keys";
import { createTask } from "../../../api/services";
import type { CreateTaskDto } from "../../../types/task";

export const useCreateTask = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (taskData: CreateTaskDto) => createTask(taskData),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [QUERY_KEYS.TASKS],
            });
        },
        onError: () => { },
    });
};
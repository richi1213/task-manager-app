import { QUERY_KEYS } from "../../../enums/query-keys";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { Task } from "../../../types/task";
import { getTasks } from "../../../api/services";

export const useTasks = (): UseQueryResult<Task[], Error> => {
  return useQuery({
    queryKey: [QUERY_KEYS.TASKS],
    queryFn: () => getTasks(),
    staleTime: 10 * 60 * 1000,
  });
};

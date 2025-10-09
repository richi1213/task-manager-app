import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
import { useTasks } from "../react-query/queries/use-tasks";
import { createColumns } from "../../utils/column-helpers";
import type { Task } from '../../types/task';

export const useTasksTable = (onEdit: (task: Task) => void) => {
  const { data: tasks = [], isLoading, isError } = useTasks();

  const table = useReactTable({
    data: tasks,
    columns: createColumns(onEdit),
    getCoreRowModel: getCoreRowModel(),
  });


  return { table, isLoading, isError };
};

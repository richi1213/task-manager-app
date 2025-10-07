import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
import { useTasks } from "../react-query/queries/use-tasks";
import { columns } from "../../utils/column-helpers";

export const useTasksTable = () => {
  const { data: tasks = [], isLoading, isError } = useTasks();

  const table = useReactTable({
    data: tasks,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return { table, isLoading, isError };
};

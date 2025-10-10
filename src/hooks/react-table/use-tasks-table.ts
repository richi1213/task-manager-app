import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";
import { useTasks } from "../react-query/queries/use-tasks";
import { createColumns } from "../../utils/column-helpers";
import type { Task } from "../../types/task";

type SortOrder = "asc" | "desc" | null;
type SortField = "createdAt" | "priority" | "completed" | null;

export const useTasksTable = (
  onEdit: (task: Task) => void,
  onDelete: (task: Task) => void,
  searchValue?: string,
  sortField?: SortField,
  sortOrder?: SortOrder,
) => {
  const { data: tasks = [], isLoading, isError } = useTasks();

  const filteredTasks = useMemo(() => {
    if (!searchValue || searchValue.trim() === "") {
      return tasks;
    }

    const searchLower = searchValue.toLowerCase().trim();
    return tasks.filter((task) => {
      const titleMatch = task.title.toLowerCase().includes(searchLower);
      const descriptionMatch = task.description
        .toLowerCase()
        .includes(searchLower);
      return titleMatch || descriptionMatch;
    });
  }, [tasks, searchValue]);

  const sorting = useMemo(() => {
    if (!sortOrder || !sortField) return [];
    return [{ id: sortField, desc: sortOrder === "desc" }];
  }, [sortField, sortOrder]);

  const table = useReactTable({
    data: filteredTasks,
    columns: createColumns(onEdit, onDelete),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
    },
    manualSorting: false,
  });

  return { table, isLoading, isError };
};

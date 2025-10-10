import { flexRender } from "@tanstack/react-table";
import { useTasksTable } from "../../../hooks/react-table/use-tasks-table";
import type { Task } from "../../../types/task";

type SortOrder = "asc" | "desc" | null;
type SortField = "createdAt" | "priority" | "completed" | null;

type TaskTableProps = {
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  searchValue?: string;
  sortField?: SortField;
  sortOrder?: SortOrder;
};

export const TaskTable: React.FC<TaskTableProps> = ({
  onEdit,
  onDelete,
  searchValue,
  sortField,
  sortOrder,
}) => {
  const { table, isLoading, isError } = useTasksTable(
    onEdit,
    onDelete,
    searchValue,
    sortField,
    sortOrder,
  );

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading tasks</div>;

  return (
    <table className="min-w-full border border-[var(--color-border)] rounded-md bg-[var(--color-bg-dark)] text-white">
      <thead className="bg-[var(--color-primary)]">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                className="px-4 py-2 text-left font-semibold border-b border-[var(--color-border)] text-white"
              >
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext(),
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr
            key={row.id}
            className="hover:bg-[var(--color-primary-dark)] text-white transition-colors duration-100"
          >
            {row.getVisibleCells().map((cell) => (
              <td
                key={cell.id}
                className="px-4 py-2 border-b border-[var(--color-border)]"
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

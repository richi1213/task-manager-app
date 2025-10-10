import { createColumnHelper } from "@tanstack/react-table";
import { Check, X, AlertCircle, ArrowUp, ArrowRight } from "lucide-react";
import type { Task } from "../types/task";
import { formatDate } from "./date-formatter";
import { Dropdown } from "../components/ui/dropdown";
const actionOptions = [
  { value: "Edit", label: "Edit" },
  { value: "Delete", label: "Delete" },
];

const columnHelper = createColumnHelper<Task>();

export const createColumns = (
  onEdit: (task: Task) => void,
  onDelete: (task: Task) => void,
) => [
  columnHelper.accessor("title", {
    header: "Title",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor("description", {
    header: "Description",
    cell: (info) => (
      <span title={info.getValue()}>
        {info.getValue().length > 60
          ? info.getValue().slice(0, 60) + "..."
          : info.getValue()}
      </span>
    ),
  }),

  columnHelper.accessor("completed", {
    header: "Completed",
    cell: (info) => (
      <div className="flex items-center justify-center">
        {info.getValue() ? (
          <Check className="h-5 w-5 text-green-500" />
        ) : (
          <X className="h-5 w-5 text-gray-500" />
        )}
      </div>
    ),
  }),

  columnHelper.accessor("priority", {
    header: "Priority",
    cell: (info) => {
      const priority = info.getValue();
      let Icon;
      let colorClass;

      if (priority === "High") {
        Icon = AlertCircle;
        colorClass = "bg-red-500";
      } else if (priority === "Medium") {
        Icon = ArrowUp;
        colorClass = "bg-yellow-500";
      } else {
        Icon = ArrowRight;
        colorClass = "bg-green-500";
      }

      return (
        <span
          className={`flex items-center gap-1 px-1.5 py-1 rounded text-white ${colorClass}`}
        >
          <Icon className="h-4 w-4" />
          {priority}
        </span>
      );
    },
  }),

  columnHelper.accessor("createdAt", {
    header: "Created At",
    cell: (info) => formatDate(info.getValue()),
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      const task = info.row.original;

      const handleAction = (action: string) => {
        if (action === "Edit") onEdit(task);
        if (action === "Delete") onDelete(task);
      };

      return (
        <div className="w-18">
          <Dropdown
            value=""
            onChange={handleAction}
            options={actionOptions}
            placeholder="⋮"
          />
        </div>
      );
    },
  }),
];

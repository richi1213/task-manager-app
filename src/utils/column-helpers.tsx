import { createColumnHelper } from "@tanstack/react-table";
import { Check, X, MoreVertical, AlertCircle, ArrowUp, ArrowRight } from "lucide-react";
import type { Task } from "../types/task";
import { formatDate } from "./date-formatter";

const columnHelper = createColumnHelper<Task>()

export const columns = [
    columnHelper.accessor('title', {
        header: 'Title',
        cell: info => info.getValue(),
    }),

    columnHelper.accessor('description', {
        header: 'Description',
        cell: info => (
            <span title={info.getValue()} >
                {
                    info.getValue().length > 40
                        ? info.getValue().slice(0, 40) + '...'
                        : info.getValue()
                }
            </span>
        ),
    }),

    columnHelper.accessor('completed', {
        header: 'Completed',
        cell: info => (
            <div className="flex items-center justify-center">
                {info.getValue() ? (
                    <Check className="h-5 w-5 text-green-500" />
                ) : (
                    <X className="h-5 w-5 text-gray-500" />
                )}
            </div>
        ),
    }),

    columnHelper.accessor('priority', {
        header: 'Priority',
        cell: info => {
            const priority = info.getValue();
            const Icon = priority === 'High' ? AlertCircle : priority === 'Medium' ? ArrowUp : ArrowRight;
            const colorClass = priority === 'High'
                ? 'bg-red-500'
                : priority === 'Medium'
                    ? 'bg-yellow-500'
                    : 'bg-green-500';

            return (
                <span className={`flex items-center gap-1 px-2 py-1 rounded text-white ${colorClass}`}>
                    <Icon className="h-4 w-4" />
                    {priority}
                </span>
            );
        },
    }),

    columnHelper.accessor('createdAt', {
        header: 'Created At',
        cell: info => formatDate(info.getValue()),
    }),

    columnHelper.display({
        id: 'actions',
        cell: () => {
            return (
                <button className="p-1 hover:bg-[var(--color-primary-dark)] rounded transition">
                    <MoreVertical className="h-5 w-5" />
                </button>
            );
        },
    }),
]
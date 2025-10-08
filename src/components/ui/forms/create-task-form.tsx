import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, AlignLeft, Flag, Send } from "lucide-react";
import {
    createTaskSchema,
    type CreateTaskSchema,
} from "../../../utils/schemas/task-schema";
import { useCreateTask } from "../../../hooks/react-query/mutations/use-create-task";

type CreateTaskFormProps = {
    onSuccess?: () => void;
}

export const CreateTaskForm: React.FC<CreateTaskFormProps> = ({ onSuccess }) => {
    const { mutate } = useCreateTask();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateTaskSchema>({
        resolver: zodResolver(createTaskSchema),
        defaultValues: {
            completed: false,
        },
    });

    const onSubmit = (data: CreateTaskSchema) => {
        mutate(data, {
            onSuccess: () => {
                onSuccess?.();
            },
        });
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 p-4 max-w-md bg-[var(--color-bg-dark)] rounded-lg border border-[var(--color-border)]"
        >

            <div className="flex flex-col">
                <label htmlFor="title" className="flex items-center gap-2 font-semibold text-white">
                    <FileText className="h-4 w-4" />
                    Title
                </label>
                <input
                    id="title"
                    type="text"
                    {...register("title")}
                    className="p-2 rounded-md border border-[var(--color-border)] bg-transparent text-white focus:outline-none focus:border-[var(--color-primary)]"
                    placeholder="Enter task title"
                />
                {errors.title && (
                    <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>
                )}
            </div>

            <div className="flex flex-col">
                <label htmlFor="description" className="flex items-center gap-2 font-semibold text-white">
                    <AlignLeft className="h-4 w-4" />
                    Description
                </label>
                <textarea
                    id="description"
                    {...register("description")}
                    className="p-2 rounded-md border border-[var(--color-border)] bg-transparent text-white focus:outline-none focus:border-[var(--color-primary)]"
                    placeholder="Enter task description"
                    rows={4}
                />
                {errors.description && (
                    <p className="text-red-400 text-sm mt-1">
                        {errors.description.message}
                    </p>
                )}
            </div>

            <div className="flex flex-col">
                <label htmlFor="priority" className="flex items-center gap-2 font-semibold text-white">
                    <Flag className="h-4 w-4" />
                    Priority
                </label>
                <select
                    id="priority"
                    {...register("priority")}
                    className="p-2 rounded-md border border-[var(--color-border)] bg-transparent text-white focus:outline-none focus:border-[var(--color-primary)]"
                >
                    <option value="" disabled className="border-[var(--color-primary)] text-[var(--color-border)]">
                        Select priority
                    </option>
                    <option className="text-[var(--color-border)]" value="Low">Low</option>
                    <option className="text-[var(--color-border)]" value="Medium">Medium</option>
                    <option className="text-[var(--color-border)]" value="High">High</option>
                </select>
                {errors.priority && (
                    <p className="text-red-400 text-sm mt-1">
                        {errors.priority.message}
                    </p>
                )}
            </div>

            <div className="flex items-center gap-2">
                <input
                    id="completed"
                    type="checkbox"
                    {...register("completed")}
                    className="w-4 h-4 rounded border-[var(--color-border)] bg-transparent focus:ring-[var(--color-primary)] focus:ring-2"
                />
                <label htmlFor="completed" className="flex items-center gap-2 font-semibold text-white cursor-pointer">
                    Completed
                </label>
            </div>

            <button
                type="submit"
                className="mt-4 flex items-center justify-center gap-2 bg-[var(--color-primary)] text-white font-semibold py-2 px-4 rounded-md hover:bg-[var(--color-primary-dark)] transition"
            >
                <Send className="h-4 w-4" />
                Create Task
            </button>
        </form >
    );
};

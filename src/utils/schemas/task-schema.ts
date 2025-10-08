import { z } from "zod";

export const createTaskSchema = z.object({
    title: z
        .string()
        .nonempty({ message: "Title is required" })
        .min(3, { message: "Title must be at least 3 characters long" }),
    description: z
        .string()
        .nonempty({ message: "Description is required" })
        .min(10, { message: "Description must be at least 10 characters long" }),
    priority: z
        .enum(["Low", "Medium", "High"])
        .refine((val) => !!val, { message: "Priority is required" }),
    completed: z.boolean(),
});

export type CreateTaskSchema = z.infer<typeof createTaskSchema>;

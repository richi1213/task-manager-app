import { useState } from "react";
import type { Task } from "../../../types/task";
import { Modal } from "../modal";
import { TaskTable } from "./task-table";
import { TaskForm } from "../form/task-form";
import { ConfirmationDialog } from "../confirmation-dialog";
import { useDeleteTask } from "../../../hooks/react-query/mutations/use-delete-task";

type SortOrder = "asc" | "desc" | null;
type SortField = "createdAt" | "priority" | "completed" | null;

type TaskTableWithActionsProps = {
  searchValue?: string;
  sortField?: SortField;
  sortOrder?: SortOrder;
};

export const TaskTableWithActions = ({
  searchValue,
  sortField,
  sortOrder,
}: TaskTableWithActionsProps) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const { mutate: deleteTask } = useDeleteTask();

  const handleEdit = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleDelete = (task: Task) => {
    setTaskToDelete(task);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete.id);
      setTaskToDelete(null);
    }
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleCloseDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    setTaskToDelete(null);
  };

  return (
    <>
      <TaskTable
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchValue={searchValue}
        sortField={sortField}
        sortOrder={sortOrder}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={selectedTask ? "Edit Task" : "Create Task"}
      >
        <TaskForm
          onSuccess={handleClose}
          defaultValues={selectedTask ? selectedTask : undefined}
        />
      </Modal>

      <ConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"?`}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </>
  );
};

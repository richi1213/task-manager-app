import { useState } from 'react';
import type { Task } from '../../types/task';
import { Modal } from './modal';
import { TaskTable } from './task-table';
import { CreateTaskForm } from './forms/create-task-form';

export const TaskTableWithActions = () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  console.log(selectedTask)

  const handleEdit = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  return (
    <>
      <TaskTable onEdit={handleEdit} />
      
      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={selectedTask ? "Edit Task" : "Create Task"}
      >
        <CreateTaskForm
          onSuccess={handleClose}
        //   defaultValues={selectedTask ?? undefined}
        />
      </Modal>
    </>
  );
};
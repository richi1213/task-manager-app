import { useState } from "react";
import { Plus } from "lucide-react";
import { SearchBar } from "./search-bar";
import { SortButton } from "./sort-button";
import { Modal } from "../modal";
import { TaskForm } from "../form/task-form";

type SortOrder = "asc" | "desc" | null;
type SortField = "createdAt" | "priority" | "completed" | null;

type TopPanelProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSortChange: (field: SortField, order: SortOrder) => void;
};

export const TopPanel = ({
  searchValue,
  onSearchChange,
  onSortChange,
}: TopPanelProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-4 mb-6">
        <SearchBar
          value={searchValue}
          onChange={onSearchChange}
          placeholder="Search tasks..."
        />

        <SortButton onSort={onSortChange} />

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-primary-dark)] transition whitespace-nowrap"
        >
          <Plus className="h-5 w-5" />
          <span>Add Task</span>
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Task"
      >
        <TaskForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

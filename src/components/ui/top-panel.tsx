import { useState } from "react";
import { Plus } from "lucide-react";
import { SearchBar } from "./search-bar";
import { SortButton } from "./sort-button";
import { Modal } from "./modal";
import { CreateTaskForm } from "./forms/create-task-form";

type SortOrder = "asc" | "desc" | null;

export const TopPanel = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSort = (order: SortOrder) => {
    console.log("Sort order:", order);
    // TODO: Implement sorting logic
  };

  return (
    <>
      <div className="flex items-center gap-4 mb-6">
        <SearchBar
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search tasks..."
        />

        <SortButton onSort={handleSort} label="Sort" />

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
        <CreateTaskForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};

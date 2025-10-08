import { useState } from "react";
import { ArrowUpDown } from "lucide-react";

type SortOrder = "asc" | "desc" | null;

interface SortButtonProps {
  onSort: (order: SortOrder) => void;
  label?: string;
}

export const SortButton = ({ onSort, label = "Sort" }: SortButtonProps) => {
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);

  const handleClick = () => {
    const newOrder: SortOrder =
      sortOrder === null ? "asc" : sortOrder === "asc" ? "desc" : null;
    setSortOrder(newOrder);
    onSort(newOrder);
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 px-4 py-2 bg-[var(--color-bg-darker)] border border-[var(--color-border)] rounded-md text-white hover:bg-[var(--color-primary-dark)] transition"
    >
      <span>{label}</span>
      <ArrowUpDown
        className={`h-5 w-5 transition-all ${
          sortOrder === "desc" ? "rotate-180" : ""
        } ${sortOrder === null ? "opacity-50" : "opacity-100"}`}
      />
    </button>
  );
};

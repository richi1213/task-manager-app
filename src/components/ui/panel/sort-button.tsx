import { useState } from "react";
import { ArrowUpDown, ChevronDown } from "lucide-react";

type SortOrder = "asc" | "desc" | null;
type SortField = "createdAt" | "priority" | "completed" | null;

type SortButtonProps = {
  onSort: (field: SortField, order: SortOrder) => void;
  label?: string;
};

const sortOptions = [
  { value: "createdAt", label: "Date" },
  { value: "priority", label: "Priority" },
  { value: "completed", label: "Status" },
];

export const SortButton = ({ onSort }: SortButtonProps) => {
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [isOpen, setIsOpen] = useState(false);

  const handleFieldChange = (field: SortField) => {
    setSortField(field);
    setIsOpen(false);
    if (sortOrder !== null) {
      onSort(field, sortOrder);
    }
  };

  const handleOrderToggle = () => {
    let newOrder: SortOrder;
    if (sortOrder === null) {
      newOrder = "asc";
    } else if (sortOrder === "asc") {
      newOrder = "desc";
    } else {
      newOrder = null;
    }
    setSortOrder(newOrder);
    onSort(sortField, newOrder);
  };

  const currentLabel =
    sortOptions.find((opt) => opt.value === sortField)?.label || "Date";

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1 px-3 py-2 bg-[var(--color-bg-darker)] border border-[var(--color-border)] rounded-md text-white hover:bg-[var(--color-primary-dark)] transition"
        >
          <span className="text-sm">{currentLabel}</span>
          <ChevronDown className="h-4 w-4" />
        </button>

        {isOpen && (
          <div className="absolute top-full mt-1 left-0 bg-[var(--color-bg-darker)] border border-[var(--color-border)] rounded-md shadow-lg z-10 min-w-[120px]">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleFieldChange(option.value as SortField)}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-[var(--color-primary-dark)] transition ${
                  sortField === option.value
                    ? "bg-[var(--color-primary-dark)]"
                    : ""
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={handleOrderToggle}
        className="flex items-center gap-2 px-3 py-2 bg-[var(--color-bg-darker)] border border-[var(--color-border)] rounded-md text-white hover:bg-[var(--color-primary-dark)] transition"
      >
        <ArrowUpDown
          className={`h-5 w-5 transition-all ${
            sortOrder === "desc" ? "rotate-180" : ""
          } ${sortOrder === null ? "opacity-50" : "opacity-100"}`}
        />
      </button>
    </div>
  );
};

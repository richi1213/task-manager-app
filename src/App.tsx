import { useState } from "react";
import { Layout } from "./components/layout/layout";
import { TopPanel } from "./components/ui/panel/top-panel";
import { TaskTableWithActions } from "./components/ui/table/task-table-with-actions";

type SortOrder = "asc" | "desc" | null;
type SortField = "createdAt" | "priority" | "completed" | null;

const App = () => {
  const [searchValue, setSearchValue] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [sortField, setSortField] = useState<SortField>(null);

  const handleSortChange = (field: SortField, order: SortOrder) => {
    setSortField(field);
    setSortOrder(order);
  };

  return (
    <Layout>
      <TopPanel
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSortChange={handleSortChange}
      />
      <TaskTableWithActions
        searchValue={searchValue}
        sortField={sortField}
        sortOrder={sortOrder}
      />
    </Layout>
  );
};

export default App;

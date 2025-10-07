import { Layout } from "./components/layout/layout";
import { TopPanel } from "./components/ui/top-panel";
import { TaskTable } from "./components/ui/task-table";

const App = () => {
  return (
    <Layout>
      <TopPanel />
      <TaskTable />
    </Layout>
  );
};

export default App;

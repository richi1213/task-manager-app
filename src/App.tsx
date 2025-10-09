import { Layout } from "./components/layout/layout";
import { TopPanel } from "./components/ui/top-panel";
import { TaskTableWithActions } from './components/ui/task-table-with-actions';

const App = () => {
  return (
    <Layout>
      <TopPanel />
      <TaskTableWithActions />
    </Layout>
  );
};

export default App;

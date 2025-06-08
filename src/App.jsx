import NewTask from "./components/NewTask";
import StatusBar from "./components/StatusBar";
import TaskList from "./components/TaskList";

export const App = () => {
  return (
    <div>
      <NewTask />
      <StatusBar />
      <TaskList />
    </div>
  );
};

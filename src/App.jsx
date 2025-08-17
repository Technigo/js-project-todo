import NewTask from "./components/NewTask";
import StatusBar from "./components/StatusBar";
import TaskList from "./components/TaskList";
import "./App.css";

export const App = () => {
  return (
    <div className="main">
      <div className="innerMain">
        <h1>ToDo App</h1>
        <NewTask />
        <StatusBar />
        <TaskList />
      </div>
    </div>
  );
};

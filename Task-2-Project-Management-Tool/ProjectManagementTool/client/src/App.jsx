import ProjectForm from "./components/ProjectForm";
import TaskForm from "./components/TaskForm";
import ProjectList from "./components/ProjectList";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div>

      <h1>📋 Project Management Tool</h1>

      <div className="section">
        <ProjectForm />
      </div>

      <div className="section">
        <TaskForm />
      </div>

      <div className="section">
        <ProjectList />
      </div>

      <div className="section">
        <TaskList />
      </div>

    </div>
  );
}

export default App;
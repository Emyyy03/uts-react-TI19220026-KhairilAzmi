import TaskForm from "../components/TaskForm";
import TaskList from "../features/tasks/TaskList";

export default function Tasks() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Daftar Tugas</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
}

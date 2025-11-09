import TaskForm from "../components/TaskForm";
import TaskList from "../features/tasks/TaskList";

export default function Tasks() {
  return (
    <div>
      <h2>Daftar Tugas</h2>
      <p>Tambahkan, tandai selesai, atau hapus tugas Anda di sini.</p>
      <TaskForm />
      <TaskList />
    </div>
  );
}

import { useSelector, useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "./taskSlice";

export default function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  if (tasks.length === 0) {
    return <p>Tidak ada tugas. Tambahkan tugas baru di atas.</p>;
  }

  return (
    <div style={styles.container}>
      <ul style={styles.list}>
        {tasks.map((task) => (
          <li key={task.id} style={styles.item}>
            <div style={styles.taskInfo}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => dispatch(toggleTask(task.id))}
                style={styles.checkbox}
              />
              <span
                style={{
                  ...styles.text,
                  textDecoration: task.completed ? "line-through" : "none",
                  color: task.completed ? "#6c757d" : "#212529",
                }}
              >
                {task.title}
              </span>
            </div>
            <button
              onClick={() => dispatch(deleteTask(task.id))}
              style={styles.deleteBtn}
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    border: "1px solid #dee2e6",
    borderRadius: "8px",
    padding: "10px 15px",
    marginBottom: "10px",
  },
  taskInfo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  checkbox: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
  },
  text: {
    fontSize: "16px",
    fontWeight: "500",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    color: "#dc3545",
    fontSize: "18px",
    cursor: "pointer",
  },
};

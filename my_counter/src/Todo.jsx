import { useState } from "react"; 
import "./Todo.css";

function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
    };

    return (
      <div className="todo-container">
        <h1>Todo List</h1>
        <input
          type="text"
          value={task}
          placeholder="enter a task"
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>

        <ul>
          {tasks.map((t, index) => (
            <li key={index}>
              {t} <button onClick={() => removeTask(index)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
      );
  }

export default Todo;
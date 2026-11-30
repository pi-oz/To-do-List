import './App.css';
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [set_of_task, setSet_of_task] = useState(() => {
    return JSON.parse(localStorage.getItem('prestate')) || [];
  });
  const [bar, setBar] = useState(0);

  function saveTasks(updatedTasks) {
    setSet_of_task(updatedTasks);
    localStorage.setItem(
      'prestate',
      JSON.stringify(updatedTasks)
    );
    change(updatedTasks);
  }

  function AddTask() {
    if (task.trim() !== "") {
      const updatedTasks = [
        ...set_of_task,
        { text: task, completed: false }
      ];
      saveTasks(updatedTasks);
      setTask("");
    }
  }

  function changeTask(index) {
    const updatedTasks = set_of_task.map((item, i) =>
      i === index
        ? { ...item, completed: !item.completed }
        : item
    );
    saveTasks(updatedTasks);
  }

  function change(tasks) {
    const total = tasks.length;
    const count = tasks.filter(item => item.completed).length;
    const percentage = total === 0 ? 0 : (count / total) * 100;
    setBar(percentage);
  }

  function clear_data() {
    localStorage.removeItem('prestate');
    setSet_of_task([]);
    setBar(0);
  }

  return (
    <div>
      <h1 id="title">Task Completion Dashboard</h1>
      <div id="main_element">
        <input
          type="text"
          id="task"
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={AddTask}>
          Add Task
        </button>

        <div id="task_list">
          {set_of_task.map((item, index) => (
            <div id="each_task" key={index}>
              <p>{item.text}</p>

              <input
                type="checkbox"
                className="task_completed"
                checked={item.completed}
                onChange={() => changeTask(index)}
              />

            </div>
          ))}
        </div>

        <button onClick={clear_data} id="delete_button">
          Clear All
        </button>

        {bar > 0 &&
          <div id="loading" style={{ width: `${bar}%` }} />
        }
      </div>
    </div>
  );
}
export default App;
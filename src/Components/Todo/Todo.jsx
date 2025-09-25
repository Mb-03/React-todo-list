import { useState } from "react";
import plusCircle from "../../assets/plus-circle.svg";
import styles from "./Todo.module.css";

const Todo = () => {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);
  const addTask = () => {
    if (task.trim()) {
      setTaskList([...taskList, { text: task, completed: false }]);
      setTask("");
    }
  };

  const removeTask = (index) => {
    setTaskList(taskList.filter((task, i) => i !== index));
  };

  const completeTask = (index) => {
    setTaskList(
      taskList.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const removeAll = () => {
    setTaskList([]);
  };

  const completeAll = () => {
    setTaskList(taskList.map((task) => ({ ...task, completed: true })));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className={styles.todoContainer}>
      <h1>To do list:</h1>
      {taskList.length !== 0 && (
        <>
          <button onClick={removeAll} className={styles.removeAll}>
            Remove All
          </button>
          <button onClick={completeAll} className={styles.completeAll}>
            Complete All
          </button>
        </>
      )}
      <div className={styles.inputContainer}>
        <input
          onKeyDown={handleKeyPress}
          className={styles.todoInput}
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Walk the dog..."
        />
        <img
          onClick={addTask}
          className={styles.inputIcon}
          src={plusCircle}
          alt="plus circle"
        />
      </div>
      <ul className={styles.myTasks}>
        {taskList.length === 0
          ? "You Don't have Any tasks at this time"
          : taskList.map((task, i) => (
              <li className={task.completed ? styles.taskComplete : ""}>
                {task.text}
                <div className={styles.inputIconsContainer}>
                  <button
                    onClick={() => completeTask(i)}
                    className={styles.completeButton}
                  >
                    ✔
                  </button>
                  <button
                    onClick={() => removeTask(i)}
                    className={styles.removeButton}
                  >
                    X
                  </button>
                </div>
              </li>
            ))}
      </ul>
    </div>
  );
};

export default Todo;

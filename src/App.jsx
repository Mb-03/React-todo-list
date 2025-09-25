import styles from "./App.module.css";
import Todo from "./Components/Todo/Todo";
const App = () => {
  return (
    <div className={styles.app}>
      <Todo />
    </div>
  );
};

export default App;

import { useDispatch } from "react-redux";
import { toggleTodo, removeTodo } from "../../redux/task/thunk";
import styles from './TaskItem.module.scss'

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeTodo(task.id));
  };

  const handleToggle = () => {
    dispatch(toggleTodo(task));
  };

  return (
      <li className={styles.taskItem}>
        <p className={task.done ? styles.done : ""}>
          { task.text }
        </p>
        <input type="checkbox" onChange={ handleToggle } checked={task.done} />
        <button onClick={ handleRemove }>Remove</button>
      </li>
  );
};

export default TaskItem;

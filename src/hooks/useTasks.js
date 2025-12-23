import { useSelector, useDispatch } from 'react-redux';
import { 
  addTask, 
  toggleTask, 
  deleteTask, 
  updateTask 
} from '../features/todos/todosSlice';

/**
 * Custom hook for managing and accessing tasks from Redux store.
 * Provides the tasks array and simplified functions to manipulate them.
 */
const useTasks = () => {
  const tasks = useSelector(state => state.todos.tasks);
  const dispatch = useDispatch();

  const handleAddTask = (text) => {
    dispatch(addTask(text));
  };

  const handleToggleTask = (id) => {
    dispatch(toggleTask(id));
  };

  const handleDeleteTask = (id) => {
    dispatch(deleteTask(id));
  };
  
  const handleUpdateTask = (id, text) => {
    dispatch(updateTask({ id, text }));
  };

  return {
    tasks,
    handleAddTask,
    handleToggleTask,
    handleDeleteTask,
    handleUpdateTask,
  };
};

export default useTasks;
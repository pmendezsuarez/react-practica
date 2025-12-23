import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTasks } from '../features/todos/todosSlice';
import { storageUtils } from '../utils/storage';

/**
 * Custom hook for managing localStorage persistence of tasks
 */
const useTasksPersistence = () => {
  const tasks = useSelector(state => state.todos.tasks);
  const dispatch = useDispatch();

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const persistedTasks = storageUtils.loadTasks();
    if (persistedTasks) {
      dispatch(setTasks(persistedTasks));
    }
  }, [dispatch]);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    storageUtils.saveTasks(tasks);
  }, [tasks]);

  return null; // This hook doesn't return any data
};

export default useTasksPersistence;

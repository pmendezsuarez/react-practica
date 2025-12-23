import { STORAGE_KEYS, MESSAGES } from '../constants';

/**
 * Utility functions for localStorage operations
 */

export const storageUtils = {
  /**
   * Save tasks to localStorage
   * @param {Array} tasks - Array of tasks to save
   */
  saveTasks: (tasks) => {
    try {
      localStorage.setItem(STORAGE_KEYS.TODO_TASKS, JSON.stringify(tasks));
    } catch (error) {
      console.error(MESSAGES.ERROR.SAVING_TO_STORAGE, error);
    }
  },

  /**
   * Load tasks from localStorage
   * @returns {Array} Array of tasks or null if not found
   */
  loadTasks: () => {
    try {
      const persistedTasks = localStorage.getItem(STORAGE_KEYS.TODO_TASKS);
      return persistedTasks ? JSON.parse(persistedTasks) : null;
    } catch (error) {
      console.error(MESSAGES.ERROR.LOADING_FROM_STORAGE, error);
      return null;
    }
  }
};

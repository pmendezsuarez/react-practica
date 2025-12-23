// Application constants and configuration

// Routes
export const ROUTES = {
  HOME: '/',
  FILTERED_TODOS: '/todos/:filterType',
  NEW_TASK: '/task/new',
  EDIT_TASK: '/task/edit/:id',
  NOT_FOUND: '*'
};

// Filter types
export const FILTER_TYPES = {
  COMPLETED: 'completed',
  PENDING: 'pending'
};

// Local Storage key
export const STORAGE_KEYS = {
  TODO_TASKS: 'todoTasks'
};

// Messages
export const MESSAGES = {
  ERROR: {
    LOADING_FROM_STORAGE: 'Error loading state from localStorage',
    SAVING_TO_STORAGE: 'Error saving state to localStorage'
  },
  PLACEHOLDER: {
    TASK_INPUT: 'Describe your task'
  },
  NAVIGATION: {
    NOT_FOUND: '404 - Page not found'
  }
};

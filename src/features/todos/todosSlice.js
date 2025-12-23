import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
};

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: generateId(),
        text: action.payload,
        isCompleted: false,
      });
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        task.isCompleted = !task.isCompleted;
      }
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },

    updateTask: (state, action) => {
      const { id, text } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) {
        task.text = text;
      }
    },

    setTasks: (state, action) => {
      state.tasks = action.payload;
    }
  },
});

export const { addTask, toggleTask, deleteTask, updateTask, setTasks } = todosSlice.actions;

export default todosSlice.reducer;
import React from 'react';
import { Link } from 'react-router-dom';
import useTasks from '../hooks/useTasks';
import './TaskItem.css';

const TaskItem = ({ task }) => {
  const { handleToggleTask, handleDeleteTask } = useTasks();

  return (
    <li className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.isCompleted}
        onChange={() => handleToggleTask(task.id)}
      />
      
      <span className="task-text">{task.text}</span>
      
      <div className="task-actions">
        <Link to={`/task/edit/${task.id}`} className="edit-link">
          Edit
        </Link>
        
        <button 
          className="delete-button"
          onClick={() => handleDeleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
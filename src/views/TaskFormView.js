import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useTasks from '../hooks/useTasks';
import { MESSAGES } from '../constants';
import '../components/TaskForm.css';

const TaskFormView = () => {
  const [taskText, setTaskText] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, handleAddTask, handleUpdateTask } = useTasks();
  
  const isEditing = !!id;

  useEffect(() => {
    if (isEditing) {
      const taskToEdit = tasks.find(t => t.id === id);
      if (taskToEdit) {
        setTaskText(taskToEdit.text);
      } else {
        navigate('/');
      }
    }
  }, [id, tasks, isEditing, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!taskText.trim()) {
      return;
    }

    if (isEditing) {
      handleUpdateTask(id, taskText);
    } else {
      handleAddTask(taskText);
    }
    
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="task-form">
      <h2>{isEditing ? 'Edit Task' : 'Add New Task'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            className="form-input"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder={MESSAGES.PLACEHOLDER.TASK_INPUT}
            autoFocus
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="form-button primary">
            {isEditing ? 'Save Changes' : 'Add Task'}
          </button>
          
          <button 
            type="button" 
            className="form-button secondary"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskFormView;
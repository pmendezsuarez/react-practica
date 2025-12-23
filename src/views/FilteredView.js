import React from 'react';
import { useParams, Link } from 'react-router-dom';
import useTasks from '../hooks/useTasks';
import TaskList from '../components/TaskList';
import { FILTER_TYPES } from '../constants';

const FilteredView = () => {
  const { filterType } = useParams();
  const { tasks } = useTasks();

  const filteredTasks = tasks.filter(task => {
    if (filterType === FILTER_TYPES.COMPLETED) {
      return task.isCompleted;
    }
    if (filterType === FILTER_TYPES.PENDING) {
      return !task.isCompleted;
    }
    return false;
  });

  const getTitle = () => {
    return filterType === FILTER_TYPES.COMPLETED ? 'Completed Tasks' : 'Pending Tasks';
  };

  const getEmptyMessage = () => {
    return filterType === FILTER_TYPES.COMPLETED 
      ? 'No completed tasks yet!' 
      : 'No pending tasks! Great job!';
  };

  return (
    <div>
      <h2 className="section-title">
        {getTitle()}
        <span className="task-count">{filteredTasks.length}</span>
      </h2>
      
      <Link to="/" className="back-link">
        ← Back to Dashboard
      </Link>
      
      <TaskList 
        tasks={filteredTasks} 
        emptyMessage={getEmptyMessage()} 
      />
    </div>
  );
};

export default FilteredView;
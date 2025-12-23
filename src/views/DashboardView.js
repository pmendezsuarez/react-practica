import React from 'react';
import useTasks from '../hooks/useTasks';
import Navigation from '../components/Navigation';
import TaskList from '../components/TaskList';

const DashboardView = () => {
  const { tasks } = useTasks();

  return (
    <div>
      <h2 className="section-title">
        All Tasks
        <span className="task-count">{tasks.length}</span>
      </h2>
      
      <Navigation />
      
      <TaskList 
        tasks={tasks} 
        emptyMessage="No tasks yet. Create your first task!" 
      />
    </div>
  );
};

export default DashboardView;
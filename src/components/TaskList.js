import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = ({ tasks, emptyMessage = "No tasks found" }) => {
  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        {emptyMessage}
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export default TaskList;

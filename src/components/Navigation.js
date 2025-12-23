import React from 'react';
import { Link } from 'react-router-dom';
import { FILTER_TYPES } from '../constants';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navigation">
      <Link to="/task/new" className="add-task-button">
        ➕ Add New Task
      </Link>
      
      <div className="filter-links">
        <span>View: </span>
        <Link to={`/todos/${FILTER_TYPES.PENDING}`} className="filter-link">
          Pending
        </Link>
        <span> | </span>
        <Link to={`/todos/${FILTER_TYPES.COMPLETED}`} className="filter-link">
          Completed
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;

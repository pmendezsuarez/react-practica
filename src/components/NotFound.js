import React from 'react';
import { Link } from 'react-router-dom';
import { MESSAGES } from '../constants';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found">
      <h2>{MESSAGES.NAVIGATION.NOT_FOUND}</h2>
      <Link to="/" className="back-link">
        ← Go back to home
      </Link>
    </div>
  );
};

export default NotFound;

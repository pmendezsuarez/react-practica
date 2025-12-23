import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import NotFound from './components/NotFound';
import DashboardView from './views/DashboardView';
import FilteredView from './views/FilteredView';
import TaskFormView from './views/TaskFormView';
import useTasksPersistence from './hooks/useTasksPersistence';
import { ROUTES } from './constants';
import './App.css';

function App() {
  // Handle localStorage persistence
  useTasksPersistence();

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path={ROUTES.HOME} element={<DashboardView />} />
          <Route path={ROUTES.FILTERED_TODOS} element={<FilteredView />} />
          <Route path={ROUTES.NEW_TASK} element={<TaskFormView />} />
          <Route path={ROUTES.EDIT_TASK} element={<TaskFormView />} />
          <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
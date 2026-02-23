import React, { createContext, useReducer, useMemo, useCallback } from 'react';
import taskReducer from '../reducers/taskReducer';

export const TaskContext = createContext();

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  selectedTask: null
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const addTask = useCallback((task) => {
    dispatch({ type: 'ADD_TASK', payload: task });
  }, []);

  const updateTask = useCallback((task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  }, []);

  const deleteTask = useCallback((taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  }, []);

  const setTasks = useCallback((tasks) => {
    dispatch({ type: 'SET_TASKS', payload: tasks });
  }, []);

  const setLoading = useCallback((loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, []);

  const setSelectedTask = useCallback((task) => {
    dispatch({ type: 'SET_SELECTED_TASK', payload: task });
  }, []);

  const value = useMemo(() => ({
    state,
    addTask,
    updateTask,
    deleteTask,
    setTasks,
    setLoading,
    setError,
    setSelectedTask
  }), [state, addTask, updateTask, deleteTask, setTasks, setLoading, setError, setSelectedTask]);

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
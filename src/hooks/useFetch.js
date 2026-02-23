import { useState, useEffect, useCallback } from 'react';
import { fetchTasks } from '../utils/api';

export const useFetch = (initialUrl = null) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (url) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchTasks(url);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialUrl) {
      fetchData(initialUrl);
    }
  }, [initialUrl, fetchData]);

  return { data, loading, error, refetch: fetchData };
};
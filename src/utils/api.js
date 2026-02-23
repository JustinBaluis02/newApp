import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchTasks = async () => {
  try {
    // Using todos from JSONPlaceholder as sample tasks
    const response = await axios.get(`${API_BASE_URL}/todos?_limit=10`);
    return response.data.map(item => ({
      id: item.id.toString(),
      title: item.title,
      description: `Task ${item.id} description`,
      completed: item.completed,
      userId: item.userId
    }));
  } catch (error) {
    throw new Error('Failed to fetch tasks');
  }
};
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  // Fetch tasks on first load
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const addTask = async () => {
    if (input.trim() === '') return;

    try {
      const res = await axios.post('http://localhost:5000/tasks', {
        title: input,
      });
      setTasks([...tasks, res.data]);
      setInput('');
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const toggleComplete = async (id, completed) => {
    try {
      const res = await axios.put(`http://localhost:5000/tasks/${id}`, {
        completed: !completed,
      });
      setTasks(
        tasks.map((task) =>
          task._id === id ? { ...task, completed: res.data.completed } : task
        )
      );
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  return (
    <div className="page-container">
      {/* 👇 Outside text on full white background */}
      <h2 className="outside-text">🚀🚀🚀Welcome to My Task Manager🚀🚀🚀</h2>
      <p className="outside-subtext">MY App - Stay organized and productive every day! -To Do List App</p>
    <div className="app">
      <h1>📝</h1>
         <h2>MY To-Do List</h2>
      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter a task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task._id}>
            <span
              onClick={() => toggleComplete(task._id, task.completed)}
              style={{
                textDecoration: task.completed ? 'line-through' : 'none',
                cursor: 'pointer',
              }}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task._id)}>(❌)Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}

export default App;

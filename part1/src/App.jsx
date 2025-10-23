import { useState } from 'react';
import './App.css';
import FormToDo from './components/FormToDo';
import List from './components/List';

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const removeTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  const setComplete = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <>
      <h2>ToDoList</h2>

      <FormToDo onAddTodo={addTask} />

      <List
        tasks={tasks}
        onRemoveTask={removeTask}
        onToggleComplete={setComplete}
      />
    </>
  );
}

export default App;
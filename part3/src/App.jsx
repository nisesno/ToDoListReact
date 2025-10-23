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

  const downloadTasks = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos');
      if (!response.ok) {
        throw new Error(`Error de red`);
      }
      const data = await response.json();
      
      const firstTenTasks = data.slice(0, 10);

      const formattedTasks = firstTenTasks.map(task => ({
        id: task.id, 
        text: task.title, 
        completed: task.completed,
      }));

      setTasks(formattedTasks); 
      
    } catch (err) {
      throw new Error(`Error al descargar las tareas`);
    } finally {
    }
  };

  return (
    <>
      <h2>ToDoList</h2>

      <button onClick={downloadTasks}>Descargar To-do List</button>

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
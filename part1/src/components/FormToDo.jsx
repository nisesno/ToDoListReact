import { useState } from 'react';

function FormToDo({ onAddTodo }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== '') {
      onAddTodo(inputValue);
      setInputValue('');
    }
  };

  return (
    <form className="form-todo" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escriba una tarea"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="input-todo"
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default FormToDo;

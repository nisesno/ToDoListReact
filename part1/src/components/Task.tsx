function Task({ task, onDelete, onToggle }) {

    const textClassName = task.completed ? 'task-text-completed' : '';

    return (
        <li>
        <span className={textClassName}>{task.text}</span>
        <button onClick={() => onToggle(task.id)}>Completar</button>
        <button onClick={() => onDelete(task.id)}>Eliminar</button>
        </li>
    );
} 

export default Task;
import Task from './Task';

function List({ tasks, onRemoveTask, onToggleComplete }) {
    return (
        <ul>
        {tasks.map(task => (
            <Task 
            key={task.id} 
            task={task} 
            onDelete={onRemoveTask} 
            onToggle={onToggleComplete}
            />
        ))}
        </ul>
    );
} 

export default List;
import { Trash } from 'lucide-react';

function TodoList({ todos, onDelete }) {
  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => onDelete(todo.id, index)}>
            <Trash />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;

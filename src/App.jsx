import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Reactの基礎をマスターする' },
    { id: 2, text: 'Todoアプリを完成させる' },
  ]);
  const [input, setInput] = useState('');

  // 追加ロジック
  const onSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return; // 空文字防止
    const newTodo = { id: Date.now(), text: input };
    setTodos([...todos, newTodo]);
    setInput('');
  };

  // 削除ロジック
  const onDelete = (id, index) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    alert(`${index}番目のアイテムが削除されました！`);
  };

  return (
    <div className="todo-container">
      <h1 className="todo-title">My Todo List</h1>
      <TodoForm input={input} setInput={setInput} onSubmit={onSubmit} />
      <TodoList todos={todos} onDelete={onDelete} />
    </div>
  );
}

export default App;

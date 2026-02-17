function TodoForm({ input, setInput, onSubmit }) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="やる事を入力してください"
      />
      <button type="submit">+</button>
    </form>
  );
}

export default TodoForm;

// Exercice 3 : Simple Todo List (ajout + suppression avec filter).
import { useState } from "react";

export default function TodoList() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();
    const name = text.trim();
    if (name === "") return;

    setTodos((previousTodos) => [
      ...previousTodos,
      { id: Date.now(), name: name },
    ]);
    setText("");
  }

  function deleteTodo(id) {
    setTodos((previousTodos) => previousTodos.filter((todo) => todo.id !== id));
  }

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">My Todo List ({todos.length})</h1>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input value={text} onChange={(event) => setText(event.target.value)} className="input flex-1" />
        <button type="submit" className="btn">Ajouter</button>
      </form>

      <ul className="mt-4 flex flex-col gap-2">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
            {todo.name}
            <button onClick={() => deleteTodo(todo.id)} className="btn-ghost">Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

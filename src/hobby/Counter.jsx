// Partie 1 : le compteur avec useState.
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Count: {count}</h1>
      <div className="flex gap-2">
        <button onClick={increment} className="btn">Increment</button>
        <button onClick={decrement} className="btn">Decrement</button>
        <button onClick={reset} className="btn-ghost">Reset</button>
      </div>
    </div>
  );
}

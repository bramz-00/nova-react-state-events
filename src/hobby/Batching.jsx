// Partie 2 : trois mises à jour d'affilée. Avec count + 1 on obtient +1, avec la version fonctionnelle +3.
import { useState } from "react";

export default function Batching() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  function addThreeFunctional() {
    setCount((previousCount) => previousCount + 1);
    setCount((previousCount) => previousCount + 1);
    setCount((previousCount) => previousCount + 1);
  }

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Count: {count}</h1>
      <div className="flex flex-col items-start gap-2">
        <button onClick={addThree} className="btn">addThree() : count + 1</button>
        <button onClick={addThreeFunctional} className="btn">addThree() : previousCount + 1</button>
        <button onClick={() => setCount(0)} className="btn-ghost">Reset</button>
      </div>
    </div>
  );
}

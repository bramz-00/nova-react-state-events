// Introduction : un compteur avec une variable normale. L'écran reste à 0.
export default function Counter() {
  let count = 0;

  function increment() {
    count++;
    console.log(count);
  }

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Count: {count}</h1>
      <button onClick={increment} className="btn">
        Increment
      </button>
    </div>
  );
}

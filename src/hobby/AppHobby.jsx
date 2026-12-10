import { useState } from "react";

const button = "border-2 border-black px-4 py-2 font-bold cursor-pointer hover:bg-black hover:text-white";
const input = "border-2 border-black px-3 py-2 w-full";

function Step({ number, title, idea, children }) {
  return (
    <section className="py-8 border-t-2 border-black">
      <p className="font-mono text-sm">ÉTAPE {number}</p>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-1 mb-4">{idea}</p>
      <div className="flex flex-col items-start gap-3">{children}</div>
    </section>
  );
}

function CounterDisplay({ label, value }) {
  return (
    <span className="text-lg">
      {label} : <b>{value}</b>
    </span>
  );
}

function HobbyItem({ name, onDelete }) {
  return (
    <li className="flex justify-between items-center border-2 border-black px-3 py-2">
      {name}
      <button onClick={onDelete} className="underline cursor-pointer">
        Supprimer
      </button>
    </li>
  );
}

export default function App() {
  let normalCounter = 0;

  const [counter, setCounter] = useState(7);
  const [isShowed, setIsShowed] = useState(false);
  const [hobbies, setHobbies] = useState([
    { id: 1, name: "Football" },
    { id: 2, name: "Lecture" },
  ]);
  const [newHobby, setNewHobby] = useState("");
  const [data, setData] = useState({
    name: "",
    age: "",
    email: "",
  });

  const randomNumber = Math.floor(Math.random() * 100);

  function handleNormalAdd() {
    normalCounter = normalCounter + 1;
    console.log("normalCounter =", normalCounter);
  }

  function handleAdd() {
    setCounter(counter + 1);
    console.log(counter);
  }

  function handleRemove() {
    setCounter(counter - 1);
    console.log(counter);
  }

  function handleShow() {
    setIsShowed(!isShowed);
  }

  function handleAddHobby(event) {
    event.preventDefault();
    if (newHobby.trim() === "") return;

    setHobbies([...hobbies, { id: Date.now(), name: newHobby.trim() }]);
    setNewHobby("");
  }

  function handleDeleteHobby(id) {
    setHobbies(hobbies.filter((hobby) => hobby.id !== id));
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setData({ ...data, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    alert(JSON.stringify(data, null, 2));
  }

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold">React : State & Events</h1>
        <p className="mt-2 mb-6 font-mono">NOVA 2.0 · 6 étapes</p>

        <div>
          <Step
            number={1}
            title="Une variable normale"
            idea="On clique, la variable change dans la console, mais l'écran reste à 0."
          >
            <CounterDisplay label="Variable normale" value={normalCounter} />
            <button onClick={handleNormalAdd} className={button}>
              add + 1
            </button>
          </Step>

          <Step
            number={2}
            title="useState"
            idea="Avec le state, React se souvient de la valeur et met l'écran à jour."
          >
            <CounterDisplay label="Counter" value={counter} />
            <div className="flex gap-3">
              <button onClick={handleAdd} className={button}>
                add + 1
              </button>
              <button onClick={handleRemove} className={button}>
                remove - 1
              </button>
            </div>
          </Step>

          <Step
            number={3}
            title="Le re-render"
            idea="Quand un state change, React relance toute la fonction : ce nombre change à chaque clic."
          >
            <CounterDisplay label="Nombre aléatoire" value={randomNumber} />
          </Step>

          <Step
            number={4}
            title="onClick et un booléen"
            idea="Un state true / false pour afficher ou cacher un élément."
          >
            <button onClick={handleShow} className={button}>
              {isShowed ? "Cacher" : "Afficher"} Nova
            </button>
            {isShowed && <span className="text-lg font-bold">Nova 2.0</span>}
          </Step>

          <Step
            number={5}
            title={`My Hobby List (${hobbies.length})`}
            idea="onChange, onSubmit, un tableau dans le state, .map() et des props."
          >
            <form onSubmit={handleAddHobby} className="flex gap-3 w-full">
              <input
                className={input}
                type="text"
                value={newHobby}
                onChange={(event) => setNewHobby(event.target.value)}
                placeholder="Ex : Chess"
              />
              <button type="submit" className={button + " shrink-0"}>
                Add Hobby
              </button>
            </form>

            {hobbies.length === 0 && <p>Aucun hobby pour l'instant.</p>}

            <ul className="flex flex-col gap-2 w-full">
              {hobbies.map((hobby) => (
                <HobbyItem
                  key={hobby.id}
                  name={hobby.name}
                  onDelete={() => handleDeleteHobby(hobby.id)}
                />
              ))}
            </ul>
          </Step>

          <Step
            number={6}
            title="Bonus : un formulaire"
            idea="Un seul state objet et un seul handleChange pour plusieurs inputs."
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
              <input
                className={input}
                type="text"
                name="name"
                value={data.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
              <input
                className={input}
                type="number"
                name="age"
                value={data.age}
                onChange={handleChange}
                placeholder="Enter your age"
              />
              <input
                className={input}
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              <button type="submit" className={button + " self-start"}>
                Submit
              </button>
            </form>
          </Step>
        </div>
      </div>
    </main>
  );
}

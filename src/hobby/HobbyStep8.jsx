// Hobby List, étapes 4 à 9 : le tableau, handleSubmit, map et key. L'input ne se vide pas encore.
import { useState } from "react";

export default function HobbyList() {
  const [newHobby, setNewHobby] = useState("");
  const [hobbies, setHobbies] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    const name = newHobby.trim();
    if (name === "") return;

    setHobbies((previousHobbies) => [
      ...previousHobbies,
      { id: Date.now(), name: name },
    ]);
  }

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">My Hobby List</h1>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={newHobby}
          onChange={(event) => setNewHobby(event.target.value)}
          placeholder="Ex : Football"
          className="input flex-1"
        />
        <button type="submit" className="btn">Add Hobby</button>
      </form>

      <ul className="mt-4 list-disc pl-6 text-lg">
        {hobbies.map((hobby) => (
          <li key={hobby.id}>{hobby.name}</li>
        ))}
      </ul>
    </div>
  );
}

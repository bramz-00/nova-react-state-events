// Hobby List, étapes 2-3 : le state de l'input et l'input contrôlé.
import { useState } from "react";

export default function HobbyList() {
  const [newHobby, setNewHobby] = useState("");

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">My Hobby List</h1>
      <div className="flex gap-2">
        <input
          value={newHobby}
          onChange={(event) => setNewHobby(event.target.value)}
          placeholder="Ex : Football"
          className="input flex-1"
        />
        <button className="btn">Add Hobby</button>
      </div>
    </div>
  );
}

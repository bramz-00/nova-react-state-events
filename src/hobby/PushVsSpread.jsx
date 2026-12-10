// Partie 2 : push modifie le tableau sans prévenir React ; le spread crée un nouveau tableau.
import { useState } from "react";

export default function PushVsSpread() {
  const [hobbies, setHobbies] = useState(["Reading"]);

  function addWithPush() {
    hobbies.push("Football");
  }

  function addWithSpread() {
    setHobbies([...hobbies, "Football"]);
  }

  return (
    <div>
      <ul className="mb-4 list-disc pl-6 text-lg">
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      <div className="flex gap-2">
        <button onClick={addWithPush} className="btn-ghost">hobbies.push()</button>
        <button onClick={addWithSpread} className="btn">setHobbies([...hobbies])</button>
      </div>
    </div>
  );
}

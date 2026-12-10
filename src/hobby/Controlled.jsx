// Partie 4 : un controlled component. Le state est la source de vérité.
import { useState } from "react";

export default function Controlled() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Votre prénom"
        className="input w-full"
      />
      <p className="mt-4 text-2xl">Bonjour {name}</p>
      <button onClick={() => setName("")} className="btn-ghost mt-4">
        Vider : setName("")
      </button>
    </div>
  );
}

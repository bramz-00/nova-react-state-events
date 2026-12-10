// Exercice 2 : Show/Hide Password.
import { useState } from "react";

export default function PasswordField() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex gap-2">
      <input
        type={visible ? "text" : "password"}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Mot de passe"
        className="input flex-1"
      />
      <button onClick={() => setVisible(!visible)} className="btn-ghost">
        {visible ? "Masquer" : "Afficher"}
      </button>
    </div>
  );
}

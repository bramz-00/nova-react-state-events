// Partie 3 : onClick, onChange et onSubmit.
import { useState } from "react";

export default function Events() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState("");

  function handleClick() {
    alert("Bonjour !");
  }

  function handleChange(event) {
    setText(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSent(text);
  }

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="mb-2 font-bold">onClick</h3>
        <button onClick={handleClick} className="btn">Dire bonjour</button>
      </section>

      <section>
        <h3 className="mb-2 font-bold">onChange</h3>
        <input onChange={handleChange} placeholder="Tapez votre nom" className="input w-full" />
        <p className="mt-2">event.target.value : « {text} »</p>
      </section>

      <section>
        <h3 className="mb-2 font-bold">onSubmit</h3>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input placeholder="Votre email" className="input flex-1" />
          <button type="submit" className="btn">Envoyer</button>
        </form>
        {sent !== "" && <p className="mt-2">Formulaire envoyé, la page ne s'est pas rechargée.</p>}
      </section>
    </div>
  );
}

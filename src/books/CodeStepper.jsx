import { useState } from "react";
import { CodePanel, parseCode } from "../slides/kit";
import "../slides/slides.css";
import { button } from "./ui";

export default function CodeStepper({ snippet, label = "Voir le code" }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const last = snippet.notes.length - 1;

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className={button}>
        {label}
      </button>
    );
  }

  return (
    <div className="w-full border-2 border-black">
      <div className="flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black">
        <span className="font-mono text-sm">
          Étape {step + 1} / {last + 1}
        </span>
        <div className="flex gap-2">
          <button onClick={() => setStep(step - 1)} disabled={step === 0} className={button}>
            ←
          </button>
          <button onClick={() => setStep(step + 1)} disabled={step === last} className={button}>
            Ajouter →
          </button>
          <button onClick={() => setOpen(false)} className={button}>
            Fermer
          </button>
        </div>
      </div>
      <CodePanel lines={parseCode(snippet.code)} step={step} className="code-demo" />
      <p className="px-3 py-2 border-t-2 border-black">{snippet.notes[step]}</p>
    </div>
  );
}

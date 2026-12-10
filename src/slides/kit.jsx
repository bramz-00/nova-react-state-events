// Outils des slides : code affiché ligne par ligne + mise en page.
import { useEffect, useRef } from "react";

// Dans le code d'une slide :
//   "2|ligne"   -> la ligne apparaît à l'étape 2
//   "0-2|ligne" -> visible des étapes 0 à 2, puis disparaît (remplacée par une autre)
//   "ligne"     -> toujours visible
export function parseCode(src) {
  return src
    .trim()
    .split("\n")
    .map((raw, index) => {
      const m = raw.match(/^(\d+)(?:-(\d+))?\|(.*)$/);
      if (!m) return { index, from: 0, to: Infinity, text: raw };
      return { index, from: Number(m[1]), to: m[2] === undefined ? Infinity : Number(m[2]), text: m[3] };
    });
}

const TOKENS =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(=>)|(<\/?[A-Za-z][\w.]*|\/?>)|\b(import|from|export|default|function|return|const|if|else|let)\b|\b(use[A-Z]\w*|set[A-Z]\w*)\b|\b(\d+)\b/g;
const CLASSES = ["", "tk-com", "tk-str", "tk-op", "tk-tag", "tk-kw", "tk-hook", "tk-num"];

export function highlight(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(TOKENS)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const group = m.findIndex((v, i) => i > 0 && v !== undefined);
    out.push(
      <span key={m.index} className={CLASSES[group]}>
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function CodePanel({ lines, step, className = "code" }) {
  const ref = useRef(null);
  const visible = lines.filter((l) => step >= l.from && step <= l.to);

  // garde les nouvelles lignes visibles si le code dépasse
  useEffect(() => {
    const first = ref.current.querySelector(".is-new");
    if (first) ref.current.scrollTop = first.offsetTop - ref.current.clientHeight / 3;
  }, [step]);

  return (
    <pre className={className} ref={ref}>
      {visible.map((l, i) => (
        <div key={l.index} className={"code-line" + (step > 0 && l.from === step ? " is-new" : "")}>
          <span className="ln">{i + 1}</span>
          <span>{highlight(l.text) || " "}</span>
        </div>
      ))}
    </pre>
  );
}

export function Slide({ title, children }) {
  return (
    <div className="slide">
      {title && <h2 className="title">{title}</h2>}
      {children}
    </div>
  );
}

// Du code affiché d'un coup, sans étapes (pour les slides de texte).
export function Code({ children }) {
  return <CodePanel lines={parseCode(children)} step={Infinity} className="code code-static" />;
}

// Slide de code : tout le code final à gauche, le vrai composant à droite.
// (L'ajout ligne par ligne est sur la page du projet, dans le bouton « Voir le code ».)
export function codeSlide({ title, code, notes, Preview, zoom = 1.25 }) {
  const lines = parseCode(code);
  return {
    steps: 0,
    render: () => (
      <Slide title={title}>
        <div className="code-layout">
          <CodePanel lines={lines} step={Infinity} />
          <div className="preview">
            <div className="preview-zoom" style={{ zoom }}>
              <Preview />
            </div>
          </div>
        </div>
        <p className="caption caption-long">{notes.join(" ")}</p>
      </Slide>
    ),
  };
}

export function textSlide(render) {
  return { steps: 0, render };
}

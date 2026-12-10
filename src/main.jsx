import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Solution from "./Solution.jsx";

function Root() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const isSolution = hash === "#solution";
  return (
    <>
      {isSolution ? <Solution /> : <App />}
      <a
        href={isSolution ? "#" : "#solution"}
        className="fixed right-6 bottom-6 border-[3px] border-[#0b1554] bg-[#d9ff3f] px-4 py-2 font-mono text-sm font-bold text-[#0b1554] shadow-[4px_4px_0_#0b1554] hover:bg-white"
      >
        {isSolution ? "← Live coding" : "Résultat final →"}
      </a>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);

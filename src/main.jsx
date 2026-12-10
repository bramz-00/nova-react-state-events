import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Deck from "./slides/Deck.jsx";
import Workshop from "./workshop/Workshop.jsx";

// #slides : la présentation · #workshop : la page où l'on code · sinon : tous les exemples
function Root() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  if (hash.startsWith("#slides")) return <Deck />;
  if (hash.startsWith("#workshop")) return <Workshop />;
  return <App />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);

// La présentation : navigation au clavier, scène 1600×900 adaptée à la fenêtre.
import { useCallback, useEffect, useState } from "react";
import { SLIDES } from "./slides";
import "./slides.css";

function startPosition() {
  const m = window.location.hash.match(/slides-(\d+)/);
  const slide = m ? Math.min(Math.max(Number(m[1]) - 1, 0), SLIDES.length - 1) : 0;
  return { slide, step: 0 };
}

export default function Deck() {
  const [pos, setPos] = useState(startPosition);
  const [scale, setScale] = useState(1);

  const next = useCallback(() => {
    setPos((p) => {
      if (p.step < SLIDES[p.slide].steps) return { ...p, step: p.step + 1 };
      if (p.slide < SLIDES.length - 1) return { slide: p.slide + 1, step: 0 };
      return p;
    });
  }, []);

  const prev = useCallback(() => {
    setPos((p) => {
      if (p.step > 0) return { ...p, step: p.step - 1 };
      if (p.slide > 0) return { slide: p.slide - 1, step: SLIDES[p.slide - 1].steps };
      return p;
    });
  }, []);

  // le numéro de slide reste dans l'URL : un rechargement revient au même endroit
  useEffect(() => {
    window.history.replaceState(null, "", "#slides-" + (pos.slide + 1));
  }, [pos.slide]);

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1600, window.innerHeight / 900));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    function onKey(e) {
      const tag = e.target.tagName;
      if (e.key === "PageDown") return e.preventDefault(), next();
      if (e.key === "PageUp") return e.preventDefault(), prev();
      if (tag === "INPUT") return;
      if (e.key === "ArrowRight" || (tag !== "BUTTON" && e.key === " ")) {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "f" || e.key === "F") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <div className="deck">
      <div className="stage" data-pos={pos.slide + "-" + pos.step} style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <div key={pos.slide} className="slide-box">
          {SLIDES[pos.slide].render(pos.step)}
        </div>
        {SLIDES[pos.slide].section && <span className="section-pill">{SLIDES[pos.slide].section}</span>}
        <span className="slide-num">
          {pos.slide + 1} / {SLIDES.length}
        </span>
      </div>
    </div>
  );
}

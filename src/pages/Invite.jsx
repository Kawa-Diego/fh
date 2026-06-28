import { useEffect, useMemo, useState } from "react";
import guestImg from "../assets/emoji.png";

const TEXT = `Olá!\n\nApós algumas análises extremamente científicas e totalmente imparciais, cheguei à conclusão de que seria muito legal passar algumas horas com você.\n\nPor isso, gostaria de fazer uma pergunta:\n\nVocê aceita sair comigo em um date ?`;

export default function Invite() {
  const [typed, setTyped] = useState("");
  const [showImage, setShowImage] = useState(false);
  const [accepted, setAccepted] = useState(null);
  const [buttonStyle, setButtonStyle] = useState({});

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTyped((current) => {
        if (index >= TEXT.length) {
          clearInterval(interval);
          setTimeout(() => setShowImage(true), 200);
          return current;
        }
        const next = current + TEXT.charAt(index);
        index += 1;
        return next;
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  const answerText = useMemo(() => {
    if (accepted === true)
      return "🎉 Perfeito! Já comecei a planejar nossa noite.";
    if (accepted === false)
      return "😅 Tentei te convencer, mas continuo na torcida por você.";
    return "Ainda esperando sua resposta...";
  }, [accepted]);

  function moveNoButton() {
    const left = Math.random() * (window.innerWidth - 160);
    const top = Math.random() * (window.innerHeight - 120);
    setButtonStyle({ position: "fixed", left: `${left}px`, top: `${top}px` });
  }

  function buttonFade() {
    const pop = document.getElementById("yes").addEventListener("click", () => {
      document.getElementById("container").classList.add("hidden");
      document.getElementById("success").classList.remove("hidden");
    });
    return pop;
  }

  return (
    <div className="page">
      <section className="hero-section">
        <div>
          <span className="hero-eyebrow">Convite</span>
          <h1 className="hero-title">
            Venha transformar este convite em uma noite inesquecível
          </h1>
          <p className="hero-copy">
            Aqui está o plano: começar com uma mensagem especial, seguir com um
            pedido sincero e terminar com um encontro encantador.
          </p>

          <div className="typing-box">{typed || "Carregando convite..."}</div>

          <img
            src={guestImg}
            alt="Surpresa romântica"
            className={`magic-image ${showImage ? "fade-in" : ""}`}
          />

          <div className="actions">
            <button className="yes" onClick={() => setAccepted(true)}>
              Aceitar ❤️
            </button>
            <button
              className="no"
              style={buttonStyle}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
            >
              Recusar 💔
            </button>
          </div>

          <div className="answer-card">
            <h3>Resposta</h3>
            <p>{answerText}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

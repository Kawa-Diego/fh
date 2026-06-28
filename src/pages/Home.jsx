import { Link } from "react-router-dom";
import Hero from "./Hero";

export default function Home() {
  return (
    <div className="page">
      <Hero />
      <section className="hero-section">
        <div className="hero-inner">
          <span className="hero-eyebrow">Missão Especial</span>
          <h1 className="hero-title">
            O convite mais doce que você vai receber hoje
          </h1>
          <p className="hero-copy">
            Um encontro pensado só para você: risadas, boa comida e um tempo de
            qualidade juntos. Vamos transformar esse convite em uma noite para
            lembrar.
          </p>
          <div className="cta-grid">
            <Link className="cta-button" to="/invite">
              Aceitar o date
            </Link>
            <Link className="cta-link" to="/invite">
              Descobrir o convite
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

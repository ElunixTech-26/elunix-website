import Image from "next/image";
import { BsArrowUpRight } from "react-icons/bs";
import { PROJETOS } from "@/app/lib/site";
import styles from "./Cases.module.css";

type Props = {
  cidade?: string; // filtra os projetos pela cidade (ex.: "Canoas")
  eyebrow?: string;
  titulo?: string;
  lead?: string;
};

// Sem props, mostra todos os projetos (home). Com props, vira a vitrine de uma cidade.
export default function Cases({
  cidade,
  eyebrow = "Projetos",
  titulo = "Negócios de verdade, no ar e no Google.",
  lead = "Cada projeto é programado do zero para o negócio e a cidade do cliente.",
}: Props) {
  const projetos = cidade ? PROJETOS.filter((p) => p.cidade.startsWith(cidade)) : PROJETOS;

  return (
    <section className="section" id="projetos">
      <div className="container">
        <div className={`${styles.cabecalho} reveal`}>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{titulo}</h2>
          </div>
          <p className="lead">{lead}</p>
        </div>

        <div className={`${styles.grid} ${projetos.length === 3 ? styles.tres : ""}`}>
          {projetos.map((p) => (
            <a
              key={p.link}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.card} reveal`}
            >
              <div className={`browser ${styles.janela}`}>
                <div className="browser-bar">
                  <span />
                  <span />
                  <span />
                  <small>{p.dominio}</small>
                </div>
                <div className={styles.print}>
                  <Image
                    src={p.img}
                    alt={`Site de ${p.nome}, desenvolvido pela Elunix`}
                    width={1896}
                    height={865}
                    sizes="(max-width: 900px) 100vw, 580px"
                  />
                </div>
              </div>

              <div className={styles.info}>
                <div>
                  <span className={styles.meta}>
                    {p.tipo} · {p.cidade}
                  </span>
                  <h3>{p.nome}</h3>
                  <p>{p.feito}</p>
                </div>
                <BsArrowUpRight className={styles.seta} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

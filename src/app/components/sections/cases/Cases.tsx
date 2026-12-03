import Image from "next/image";
import { BsArrowUpRight } from "react-icons/bs";
import { PROJETOS } from "@/app/lib/site";
import styles from "./Cases.module.css";

export default function Cases() {
  return (
    <section className="section" id="projetos">
      <div className="container">
        <div className={`${styles.cabecalho} reveal`}>
          <div>
            <span className="eyebrow">Projetos</span>
            <h2>Negócios de verdade, no ar e no Google.</h2>
          </div>
          <p className="lead">Cada projeto é programado do zero para o negócio e a cidade do cliente.</p>
        </div>

        <div className={styles.grid}>
          {PROJETOS.map((p) => (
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

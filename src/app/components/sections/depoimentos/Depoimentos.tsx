import { DEPOIMENTOS } from "@/app/lib/site";
import styles from "./Depoimentos.module.css";

// Só aparece quando tiver depoimento real em DEPOIMENTOS (src/app/lib/site.ts).
export default function Depoimentos() {
  if (DEPOIMENTOS.length === 0) return null;

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow reveal">Quem já trabalha com a Elunix</span>
        <div className={styles.grid}>
          {DEPOIMENTOS.map((d) => (
            <figure key={d.nome} className={`${styles.card} reveal`}>
              <blockquote>“{d.texto}”</blockquote>
              <figcaption>
                <strong>{d.nome}</strong>
                <span>{d.negocio}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

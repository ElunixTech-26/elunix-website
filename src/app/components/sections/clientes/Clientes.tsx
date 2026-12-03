import { PROJETOS } from "@/app/lib/site";
import styles from "./Clientes.module.css";

export default function Clientes() {
  return (
    <div className={styles.faixa}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.label}>Projetos no ar</span>
        <ul className={styles.lista}>
          {PROJETOS.map((p) => (
            <li key={p.link}>{p.nome}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

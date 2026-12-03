import styles from "./Problema.module.css";

const sinais = [
  "Horário de atendimento que mudou e ninguém atualizou",
  "Serviço novo que não aparece no site",
  "Avaliação no Google esperando resposta",
  "Fotos do perfil de anos atrás",
];

export default function Problema() {
  return (
    <section className="section">
      <div className={`container ${styles.grid}`}>
        <div className="reveal">
          <span className="eyebrow">Por que acompanhar</span>
          <h2>Colocar o site no ar é só o começo.</h2>
        </div>

        <div className="reveal">
          <p className="lead">
            Depois do lançamento, o negócio continua mudando. Quando ninguém cuida dessas mudanças,
            quem procura por você no Google encontra informação velha e acaba ligando para outro.
          </p>

          <ul className={styles.sinais}>
            {sinais.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

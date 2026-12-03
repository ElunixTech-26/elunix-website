import styles from "./Processo.module.css";

const etapas = [
  {
    titulo: "Conversa e diagnóstico",
    texto: "Entendemos o seu negócio, quem é o seu cliente e como você aparece no Google hoje.",
  },
  {
    titulo: "Design e desenvolvimento",
    texto: "Você aprova o visual antes. Depois o site é programado do zero, pensado primeiro para o celular.",
  },
  {
    titulo: "No ar e no Google",
    texto: "Site publicado, Google Meu Negócio configurado e as métricas prontas para medir os contatos.",
  },
  {
    titulo: "Acompanhamento",
    texto: "Se você quiser, seguimos juntos todo mês com manutenção, SEO local e o perfil do Google.",
  },
];

export default function Processo() {
  return (
    <section className={`section ${styles.processo}`}>
      <div className="container">
        <div className={`${styles.cabecalho} reveal`}>
          <span className="eyebrow">Como funciona</span>
          <h2>Do primeiro contato ao acompanhamento.</h2>
        </div>

        <ol className={styles.etapas}>
          {etapas.map((e, i) => (
            <li key={e.titulo} className="reveal">
              <span className={styles.numero}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

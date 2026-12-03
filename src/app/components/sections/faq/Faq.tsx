import { BsPlus } from "react-icons/bs";
import styles from "./Faq.module.css";

export type Pergunta = { p: string; r: string };

const PERGUNTAS_HOME: Pergunta[] = [
  {
    p: "Preciso contratar o acompanhamento mensal?",
    r: "Não. Você pode contratar só o site. O acompanhamento é para quem quer o site e o perfil do Google sempre atualizados, sem precisar se preocupar com isso.",
  },
  {
    p: "Já tenho um site. Vocês fazem só a manutenção?",
    r: "Fazemos. Primeiro avaliamos o site que você já tem. Se der para trabalhar em cima dele, assumimos a manutenção sem precisar refazer tudo.",
  },
  {
    p: "Quanto custa?",
    r: "Depende do que o seu negócio precisa. Na primeira conversa entendemos o seu cenário e você recebe uma proposta com escopo e valor fechados, sem surpresa depois.",
  },
  {
    p: "Vocês atendem fora de Canoas?",
    r: "Sim. A maioria dos clientes é de Canoas e Porto Alegre, mas o atendimento é remoto e funciona para qualquer cidade.",
  },
];

type Props = {
  perguntas?: Pergunta[];
  titulo?: string;
};

// Sem props usa as perguntas da home. Cada página pode passar as suas.
export default function Faq({ perguntas = PERGUNTAS_HOME, titulo = "Perguntas que todo cliente faz." }: Props) {
  // FAQPage em JSON-LD: o Google entende que é uma seção de perguntas e respostas.
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: perguntas.map((q) => ({
      "@type": "Question",
      name: q.p,
      acceptedAnswer: { "@type": "Answer", text: q.r },
    })),
  };

  return (
    <section className="section" id="duvidas">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={`container ${styles.grid}`}>
        <div className="reveal">
          <span className="eyebrow">Dúvidas</span>
          <h2>{titulo}</h2>
        </div>

        {/* <details> nativo: abre e fecha sem JavaScript */}
        <div className={`${styles.lista} reveal`}>
          {perguntas.map((q) => (
            <details key={q.p} className={styles.item} name="faq">
              <summary>
                {q.p}
                <BsPlus className={styles.icone} />
              </summary>
              <p>{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { BsArrowUpRight } from "react-icons/bs";
import styles from "./Servicos.module.css";

type Servico = { id: string; nome: string; descricao: string };

const projeto: Servico[] = [
  {
    id: "sites",
    nome: "Site institucional",
    descricao: "Programado do zero em Next.js, rápido no celular e com a base de SEO pronta.",
  },
  {
    id: "landing",
    nome: "Landing page",
    descricao: "Uma página com um objetivo só: fazer o cliente chamar você no WhatsApp.",
  },
];

const mensal: Servico[] = [
  {
    id: "manutencao",
    nome: "Manutenção do site",
    descricao: "Atualizações, conteúdo novo, ajustes e segurança. Pediu, a gente faz.",
  },
  {
    id: "seo",
    nome: "SEO local",
    descricao: "Para você aparecer quando alguém da sua cidade busca pelo que você faz.",
  },
  {
    id: "gmb",
    nome: "Google Meu Negócio",
    descricao: "Perfil completo, posts, fotos e avaliações respondidas, todo mês.",
  },
];

function Lista({ itens }: { itens: Servico[] }) {
  return (
    <ul className={styles.lista}>
      {itens.map((s) => (
        <li key={s.id}>
          <Link href={`/services#${s.id}`} className={styles.item}>
            <div>
              <h3>{s.nome}</h3>
              <p>{s.descricao}</p>
            </div>
            <BsArrowUpRight className={styles.seta} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Servicos() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <div className={`${styles.cabecalho} reveal`}>
          <span className="eyebrow">Serviços</span>
          <h2>Do site no ar ao cliente chegando.</h2>
          <p className={`lead ${styles.local}`}>
            Está em Canoas? Veja como funciona a{" "}
            <Link href="/canoasSeo">criação de sites em Canoas</Link>.
          </p>
        </div>

        <div className={styles.colunas}>
          <div className={`${styles.coluna} reveal`}>
            <div className={styles.colunaTopo}>
              <span className={styles.tag}>Projeto</span>
              <p className="muted">Para colocar o seu negócio na internet.</p>
            </div>
            <Lista itens={projeto} />
          </div>

          <div className={`${styles.coluna} ${styles.destaque} reveal`}>
            <div className={styles.colunaTopo}>
              <span className={`${styles.tag} ${styles.tagMensal}`}>Acompanhamento mensal</span>
              <p className="muted">Para o site e o Google continuarem trazendo cliente.</p>
            </div>
            <Lista itens={mensal} />
          </div>
        </div>
      </div>
    </section>
  );
}

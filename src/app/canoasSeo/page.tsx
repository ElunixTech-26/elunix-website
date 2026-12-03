import Link from "next/link";
import { BsArrowRight, BsCheck2, BsGeoAltFill } from "react-icons/bs";
import CardSeo from "../components/cardSeo/CardSeo";
import Cases from "../components/sections/cases/Cases";
import Processo from "../components/sections/processo/Processo";
import Faq, { type Pergunta } from "../components/sections/faq/Faq";
import CtaFinal from "../components/sections/ctaFinal/CtaFinal";
import { WHATSAPP_URL } from "../lib/site";
import styles from "./CanoasSEO.module.css";

// Página que já ranqueia pra "criação de sites em Canoas".
// A URL e o H1 ficam iguais: o que mudou foi o conteúdo em volta deles.
// Metadados no layout.tsx desta pasta.

const problemas = [
  {
    titulo: "Site lento ou inexistente",
    texto: "O cliente busca no Google e não encontra, ou encontra e desiste porque a página demora.",
  },
  {
    titulo: "Sem posicionamento local",
    texto: "Você existe, mas o Google Maps não sabe. O concorrente aparece primeiro.",
  },
  {
    titulo: "Site igual a tantos outros",
    texto: "Modelo pronto, texto genérico e nada que mostre por que escolher você.",
  },
  {
    titulo: "Sem métrica, sem controle",
    texto: "Não dá pra melhorar o que não se mede. Sem dados, cada decisão é um chute.",
  },
];

const entregas = [
  "Site próprio em Next.js, rápido e seguro",
  "Google Meu Negócio otimizado e verificado",
  "Google Analytics e Search Console configurados",
  "SEO técnico pronto desde o primeiro dia",
  "Dados do seu negócio estruturados para o Google em Canoas",
  "30 dias de suporte inclusos e acompanhamento mensal opcional",
];

const bairros = [
  "Centro",
  "Niterói",
  "Mathias Velho",
  "Marechal Rondon",
  "Igara",
  "Harmonia",
  "São José",
  "Estância Velha",
  "Fátima",
  "Nossa Senhora das Graças",
  "Rio Branco",
  "São Luís",
  "Guajuviras",
  "Olaria",
];

const cidades = ["Porto Alegre", "Esteio", "Sapucaia do Sul", "Nova Santa Rita", "São Leopoldo", "Novo Hamburgo"];

const perguntas: Pergunta[] = [
  {
    p: "Quanto custa criar um site em Canoas?",
    r: "Depende do que o seu negócio precisa. Uma landing page de uma página custa menos que um site institucional completo. Depois de uma conversa rápida, você recebe uma proposta com escopo e valor fechados.",
  },
  {
    p: "Quanto tempo leva para o site ficar pronto?",
    r: "Uma landing page fica pronta em 5 a 7 dias úteis. Um site institucional leva de 2 a 4 semanas. O prazo exato vai na proposta.",
  },
  {
    p: "Meu site vai aparecer no Google?",
    r: "O site já sai com a base de SEO pronta: título e descrição certos, dados do negócio para o Google e carregamento rápido. Os primeiros sinais nas buscas de Canoas costumam aparecer entre 30 e 60 dias, e o Google Meu Negócio acelera bastante esse caminho.",
  },
  {
    p: "Vocês fazem a manutenção depois que o site vai ao ar?",
    r: "Fazemos. Os primeiros 30 dias de suporte já vêm inclusos. Depois, se você quiser, seguimos com o acompanhamento mensal: atualizações, SEO local e o cuidado do seu perfil no Google.",
  },
  {
    p: "Já tenho um site. Dá pra melhorar o que existe?",
    r: "Dá. Primeiro avaliamos o site atual. Se der para trabalhar em cima dele, melhoramos o que já existe sem precisar refazer tudo.",
  },
];

export default function CanoasSeo() {
  return (
    <>
      {/* Hero: H1 mantido igual, é o que o Google já associa ao termo */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <span className={`eyebrow ${styles.selo}`}>
              <BsGeoAltFill /> Exclusivo para Canoas · RS
            </span>
            <h1>
              Criação de <span className={styles.destaque}>Sites</span> em Canoas, RS.
            </h1>
            <p className="lead">
              Sites profissionais, SEO local e Google Meu Negócio para negócios de Canoas aparecerem
              primeiro no Google.
            </p>
            <div className={styles.ctas}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Conversar no WhatsApp
                <BsArrowRight />
              </a>
              <Link href="#projetos" className="btn btn-ghost">
                Ver sites em Canoas
              </Link>
            </div>
          </div>

          <div className={styles.mapa}>
            <CardSeo />
          </div>
        </div>
      </section>

      {/* Abertura: o trecho que o Google mais pesa pra entender a página */}
      <section className="section">
        <div className={`container ${styles.abertura}`}>
          <div className="reveal">
            <span className="eyebrow">Sites para negócios de Canoas</span>
            <h2>Seu negócio encontrado por quem procura em Canoas.</h2>
          </div>
          <div className={`${styles.textoAbertura} reveal`}>
            <p>
              A Elunix faz <strong>criação de sites em Canoas</strong> para negócios que querem ser
              encontrados por quem procura no Google. Cada site é programado do zero, pensado
              primeiro para o celular e entregue com a base de SEO local pronta: título e descrição
              certos, dados do negócio para o Google e carregamento rápido.
            </p>
            <p>
              Atendemos empresas, clínicas, oficinas, lojas e profissionais autônomos de todos os
              bairros de Canoas e das cidades vizinhas. E o trabalho não termina no lançamento:
              depois que o site vai ao ar, você pode seguir com manutenção, SEO local e o cuidado do
              seu perfil no Google Meu Negócio, todo mês.
            </p>
          </div>
        </div>
      </section>

      {/* Problemas */}
      <section className={`section ${styles.faixa}`}>
        <div className="container">
          <div className={`${styles.cabecalho} reveal`}>
            <span className="eyebrow">O problema</span>
            <h2>Por que tantos negócios em Canoas não crescem online?</h2>
          </div>
          <ol className={styles.problemas}>
            {problemas.map((p, i) => (
              <li key={p.titulo} className="reveal">
                <span className={styles.numero}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Entregas */}
      <section className="section">
        <div className={`container ${styles.entregasGrid}`}>
          <div className="reveal">
            <span className="eyebrow">A solução</span>
            <h2>O que você recebe com a Elunix.</h2>
          </div>
          <ul className={`${styles.entregas} reveal`}>
            {entregas.map((e) => (
              <li key={e}>
                <BsCheck2 />
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prova local: só os projetos de Canoas */}
      <Cases
        cidade="Canoas"
        eyebrow="Projetos em Canoas"
        titulo="Sites que já estão no ar em Canoas."
        lead="Negócios daqui, com site programado do zero e pensado para as buscas da cidade."
      />

      <Processo />

      {/* Área de atendimento */}
      <section className="section">
        <div className={`container ${styles.area}`}>
          <div className="reveal">
            <span className="eyebrow">Área de atendimento</span>
            <h2>Toda Canoas e região.</h2>
            <p className="lead">
              Atendemos negócios de todos os bairros de Canoas e das cidades vizinhas da região
              metropolitana.
            </p>
          </div>
          <div className="reveal">
            <h3 className={styles.subtitulo}>Bairros de Canoas</h3>
            <ul className={styles.chips}>
              {bairros.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <h3 className={styles.subtitulo}>Cidades vizinhas</h3>
            <ul className={styles.chips}>
              {cidades.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq perguntas={perguntas} titulo="Dúvidas sobre criação de sites em Canoas." />

      <CtaFinal />
    </>
  );
}

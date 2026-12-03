import Link from "next/link";
import { BsArrowRight, BsCheck2 } from "react-icons/bs";
import { WHATSAPP_URL } from "@/app/lib/site";
import HeroPhone from "./HeroPhone";
import styles from "./Hero.module.css";

// Server Component. Só o celular animado (HeroPhone) roda no navegador.
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.texto}>
          <span className="eyebrow">Sites e Google para negócios locais · Canoas, RS</span>

          <h1>
            Seu negócio encontrado no Google.{" "}
            <span className={styles.h1Muted}>E bem cuidado depois disso.</span>
          </h1>

          <p className="lead">
            Criamos o site do seu negócio, colocamos ele no Google e seguimos cuidando de tudo todo
            mês. Para negócios de Canoas, Porto Alegre e região.
          </p>

          <div className={styles.ctas}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Conversar no WhatsApp
              <BsArrowRight />
            </a>
            <Link href="#projetos" className="btn btn-ghost">
              Ver projetos
            </Link>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <HeroPhone />

          <div className={styles.cardMes}>
            <span className={styles.cardTitulo}>Acompanhamento do mês</span>
            <ul>
              <li><BsCheck2 /> Conteúdo do site atualizado</li>
              <li><BsCheck2 /> Post novo no Google</li>
              <li><BsCheck2 /> Avaliações respondidas</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { WHATSAPP_URL } from "@/app/lib/site";
import styles from "./CtaFinal.module.css";

export default function CtaFinal() {
  return (
    <section className="section">
      <div className="container">
        <div className={`${styles.caixa} reveal`}>
          <h2>Vamos conversar sobre o seu negócio?</h2>
          <p className="lead">
            Conta pra gente o que você precisa. Se fizer sentido, você recebe uma proposta com
            escopo e valor fechados.
          </p>
          <div className={styles.ctas}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Conversar no WhatsApp
              <BsArrowRight />
            </a>
            <Link href="/contato" className="btn btn-ghost">
              Prefiro mandar uma mensagem
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

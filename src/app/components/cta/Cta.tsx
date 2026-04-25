import Link from 'next/link';
import styles from './Cta.module.css';
import { BsArrowRight } from 'react-icons/bs';

export default function Cta(){
    return (
        <section className={styles.cta}>
            <div className={styles.ctaContainer}>

                <div className={styles.textContent}>

                    <div className={styles.mainTextWrapper}>
                        <h1>Pronto para ter um site que <span>trabalha por você</span>?</h1>
                        <p>Orçamento gratuito em até 24 horas. Sem compromisso.</p>
                    </div>

                    <div className={styles.btnDivWrapper}>
                        <Link href={'/contato'} className={styles.primaryBtn}>
                            <span>Solicitar orçamento grátis</span>
                            <BsArrowRight />
                        </Link>

                        <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio." target='_blank' rel='noopener noreferrer' className='flex items-center gap-2'>
                            <span>Ou fale direto no whatsapp</span>
                            <BsArrowRight />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
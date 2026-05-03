'use client'

import { BsArrowRight } from 'react-icons/bs';
import styles from './Seo.module.css';
import Link from 'next/link';
import { useRevealOnScroll } from '@/app/hooks/useRevealOnScroll';

export default function Seo(){

    useRevealOnScroll();

    return (
        <section className={styles.seo}>
            <div className={styles.seoContainer}>

                <div className={styles.enterSectionDiv}>
                    <div className={styles.divWhat} data-reveal="animate-fade-in">
                        <div className={styles.divDetail}></div>
                        <span>SEO LOCAL</span>                    
                    </div>

                    <div className={styles.titleWrapper} data-reveal="animate-fade-in">
                        <h1>Seu negócio aparece no Google quando alguém busca <span>em Canoas</span>?</h1>
                        <p>A maioria dos seus concorrentes já está lá. Fazemos SEO local técnico + Google Meu Negócio para colocar seu negócio no topo das buscas da região.</p>
                    </div>
                </div>

                <div className={styles.secondSection}>
                    <Link href='/canoasSeo' className={styles.primaryBtn}>
                        <span>Quero aparecer no Google</span>
                        <BsArrowRight />
                    </Link>

                    <Link href='/services#seo' className={styles.secondaryBtn}> Como funciona o SEO</Link>
                </div>
            </div>
        </section>
    )
}
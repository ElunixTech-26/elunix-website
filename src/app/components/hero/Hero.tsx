'use client'

import Link from 'next/link';
import styles from './Hero.module.css';
import { useEffect } from 'react';
import { BsArrowRight, BsArrowUpRight, BsDot } from 'react-icons/bs';
import { useRevealOnScroll } from '@/app/hooks/useRevealOnScroll';


export default function Hero(){

    useRevealOnScroll();
    
    // lógica da escrita das palavras
    useEffect(() => {
        const words = [" convertem.", " vendem.", " atraem."]
        let wordIndex = 0;
        let charIndex = words[0].length;
        let deleting = true;

        const el = document.getElementById("typewriter");
        if (!el) return;

        function tick (){
            const current = words[wordIndex];

            if (deleting){
                charIndex--;
                el!.textContent = current.slice(0, charIndex);

                if (charIndex === 0){
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    setTimeout(tick, 400);
                    return;
                }
                setTimeout(tick, 60);

            } else {
                charIndex++;
                el!.textContent = words[wordIndex].slice(0, charIndex);

                if(charIndex === words[wordIndex].length){
                    deleting = true;
                    setTimeout(tick, 1800);
                    return;
                }

                setTimeout(tick, 120);
            }
        }
        const timer = setTimeout(tick, 1800);
        return () => clearTimeout(timer);
    }, []);

    return(
        <main className={styles.hero}>
            <div className={styles.heroContainer}>

                <div className={styles.textDiv}>
                    <div className={styles.accentPill}>
                        <div className={styles.pulseBall}>
                            <BsDot />
                        </div>
                        <span>Criação de sites profissionais - Canoas, RS</span>
                    </div>

                    <div className={styles.mainTextDiv}>
                        <h1 className={styles.heroTitle}>
                            Sites que <br/>
                            <span id="typewriter" className={styles.typewriter}> convertem.</span> <br/>
                            <span>Não só bonitos.</span>
                        </h1>

                        <p className='animate-fade-up'>Desenvolvemos sites e landing pages para negócios em Canoas e região metropolitana de Porto Alegre, otimizados para o Google e projetados para converter visitante em cliente.</p>
                    </div>

                    <div className={styles.divBtn}>
                        <Link href={'/contato'} className={`${styles.primaryBtn}`} data-reveal='animate-fade-up'>
                            Solicitar orçamento grátis
                            <BsArrowRight />
                        </Link>

                        <Link href={'/portfolio'} className={`${styles.secondaryBtn}`} data-reveal='animate-fade-up'>
                            Ver Portfólio
                            <BsArrowUpRight />
                        </Link>

                    </div>
                </div>

                {/* autorithy section */}
                <div className={styles.autorithyContainer} data-reveal='animate-fade-up'>
                    <div className={styles.autorithyItem}>
                        <span>100%</span>
                        <span>SITES SOB MEDIDA</span>
                    </div>
                    <div className={styles.divDetail}></div>
                    <div className={styles.autorithyItem}>
                        <span>SEO</span>
                        <span>BASE OTIMIZADA GOOGLE</span>
                    </div>
                    <div className={styles.divDetail}></div>
                    <div className={styles.autorithyItem}>
                        <span>24H</span>
                        <span>RESPOSTA</span>
                    </div>
                </div>
                
            </div>
        </main>
    )
}
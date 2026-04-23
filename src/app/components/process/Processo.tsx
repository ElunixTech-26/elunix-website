'use client'

import { useState } from 'react';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import styles from './Processo.module.css';
import { useRevealOnScroll } from '@/app/hooks/useRevealOnScroll';

const steps = [
    {
        img: '01',
        number: 'PASSO 01',
        title: 'Briefing & estratégia',
        description: 'Entendemos seu negócio, seus clientes e seus objetivos.'
    },
    {
        img: '02',
        number: 'PASSO 02',
        title: 'Design & protótipo',
        description: 'Desenhamos layouts, fluxos e o design system completo.'
    },
    {
        img: '03',
        number: 'PASSO 03',
        title: 'Desenvolvimento',
        description: 'Código próprio em Next.js, performance e SEO técnico.'
    },
    {
        img: '04',
        number: 'PASSO 04',
        title: 'Entrega & SEO',
        description: 'Site no ar, Google Meu Negócio ativo, métricas configuradas.'
    },
]
 

export default function Process(){

    const [current, setCurrent] = useState(0);

    useRevealOnScroll();
    
    // para voltar, pega o índice atual, e diminui 1, o padrão é 0
    const prev = () => setCurrent(i => Math.max(i - 1, 0));
    
    // para o próximo, pega o índice atual, acrescenta 1, e o padrão é o tamanho do array de steps - 1  
    const next = () => setCurrent(i => Math.min(i + 1, steps.length - 1));

    return (
        <section className={styles.process}>
            <div className={styles.processContainer}>

                <div className={styles.divWhat} data-reveal="animate-fade-in">
                    <div className={styles.divDetail}></div>
                    <span>PROCESSO</span>                    
                </div>

                <div className={styles.titleWrapper} data-reveal="animate-fade-in">
                    <h1>Como funciona</h1>
                    <p>Do briefing ao site no ar.</p>
                </div>

                <div className={styles.carouselWrapper}>

                    <div className={styles.stepContainer} style={{ transform: `translateX(-${current * 100}%)` }}>
                        {steps.map((step, index) => {
                            return(
                                <div key={index} className={styles.stepCardWrapper} data-reveal="animate-slide-in-left">

                                    <div className={styles.stepCard}>
                                        
                                            <div className={styles.stepBg}>
                                                {step.img}
                                            </div>

                                            <div className={styles.stepContent}>
                                                <span>{step.number}</span>
                                                <div className='flex flex-col gap-2 mt-2'>
                                                    <h3>{step.title}</h3>
                                                    <span className={styles.description}>{step.description}</span>
                                                </div>
                                            </div>

                                    </div>

                                    {index !== 3 && (
                                        <BsArrowRight className={`${styles.arrowIcon} hidden md:block`} />
                                    )}

                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* botões e dots — só no mobile */}
                <div className={styles.carouselControls}>
                    <button onClick={prev} disabled={current === 0}>
                        <BsArrowLeft />
                    </button>
                    
                    <div className={styles.dots}>
                        {steps.map((_, i) => (
                        <span key={i} className={`${styles.dot} ${i === current ? styles.dotActive : ''}`} />
                        ))}
                    </div>
                    
                    <button onClick={next} disabled={current === steps.length - 1}>
                        <BsArrowRight />
                    </button>
                </div>

            </div>
        </section>
    )
}
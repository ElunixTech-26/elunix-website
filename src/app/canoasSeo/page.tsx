'use client'

import { BsArrowRight, BsChatFill, BsCheck, BsDot, BsPinMap } from 'react-icons/bs';
import CardSeo from '../components/cardSeo/CardSeo';
import styles from './CanoasSEO.module.css';
import Link from 'next/link';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';


const problemas = [
    {
        title: "Site lento ou inexistente",
        description: "Cliente busca no Google e não encontra ou encontra e desiste por lentidão.",
        numero: "PROBLEMA 01"
    },
    {
        title: "Sem posicionamento local",
        description: "Você existe, mas o Google Maps não sabe. Concorrente aparece primeiro.",
        numero: "PROBLEMA 02"
    },
    {
        title: "Template genérico, marca genérica",
        description: "Site igual ao do vizinho, negócio igual ao do vizinho. Sem diferencial.",
        numero: "PROBLEMA 03"
    },
    {
        title: "Sem métrica, sem controle",
        description: "Não dá pra melhorar o que não se mede. A maioria voa às cegas.",
        numero: "PROBLEMA 04"
    },
]

const entregas = [
    {title: "Site próprio em Next.js, rápido e seguro"},
    {title: "Google Meu Negócio otimizado e verificado"},
    {title: "Google Analytics + Search Console"},
    {title: "SEO técnico configurado desde o dia 1"},
    {title: "Schema LocalBusiness para Canoas"},
    {title: "30 dias de suporte pós-entrega"}
]

export default function CanoasSeo(){

    useRevealOnScroll();

    return (
        <main className={styles.canoasSeo}>
            <div className={styles.canoasSeoContainer} data-reveal="animate-fade-up">
                
                <section className={styles.titleContainer}>
                    <div className={styles.accentPill}>
                        <div className={styles.pulseBall}>
                            <BsDot />
                        </div>
                        <BsPinMap />
                        <span>Exclusivo para Canoas · RS</span>
                    </div>


                    <h1>Criação de <span>Sites</span> em Canoas, RS.    </h1>

                    <p>Sites profissionais, SEO local e Google Meu Negócio para negócios de Canoas aparecerem primeiro no Google.</p>

                    <div className='flex flex-col md:flex-row items-center gap-4 mt-4'>
                        <Link href={'/contato'} className={styles.primaryBtn}>
                            Orçamento grátis em 24h
                            <BsArrowRight />
                        </Link>

                        
                        <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio."
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp" className={styles.wppBtn}>
                            <BsChatFill />
                            Whatsapp
                        </a>
                    </div>
                </section>


                <div className={styles.cardDiv}>
                    <CardSeo />
                </div>
            </div>

            <section className={styles.problemContainer} data-reveal="animate-fade-up">
                <div className={styles.subtitleContainer}>
                    <h2>Por que <span>tantos negócios em Canoas</span> não crescem online?</h2>
                </div>

                <div className={styles.problemGrid}>
                    {problemas.map((problema, index) => {
                        return(
                            <div key={index} className={styles.problemCard} data-reveal="animate-fade-up">
                                <span>{problema.numero}</span>
                                <h3>{problema.title}</h3>
                                <p>{problema.description}</p>
                            </div>
                        )
                    })}
                </div>

            </section>


            <section className={styles.ganhoContainer}>

                <div className={styles.divWhat} data-reveal="animate-fade-up">
                    <div className={styles.divDetail}></div>
                    <span>A SOLUÇÃO</span>                    
                </div>

                <div className={styles.titleGanhoContainer}>
                    <h2>O que você recebe com a <span>Elunix</span></h2>
                </div>


                <div className={styles.entregaGrid} data-reveal="animate-slide-in-left">
                    {entregas.map((ent, index) => {
                        return (
                            <div className='flex items-center gap-4' key={index}>
                                <BsCheck className={styles.checkIcon} size={25}/>
                                <span>
                                    {ent.title}
                                </span>

                            </div>
                        )
                    })}
                </div>
            </section>



            <section className={styles.canoasCtaSection} data-reveal="animate-fade-in">
                <div className={styles.titleDiv}>
                    <h2>Seu site em Canoas, feito para <span>gerar resultados</span>.</h2>
                    <p>Orçamento grátis em até 24h. Sem compromisso.</p>
                </div>
                
                <div className='flex md:flex-row flex-col items-center gap-6 mt-4'>
                    <Link href={'/contato'} className={styles.primaryBtn}>
                        Solicitar Orçamento
                        <BsArrowRight />
                    </Link>

                    <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio."
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp" className={styles.wppBtn}>
                        <BsChatFill />
                        Whatsapp Direto
                    </a>
                </div>
            </section>
        </main>
    )
}

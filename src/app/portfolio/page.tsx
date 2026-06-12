'use client'

import { BsArrowRight } from 'react-icons/bs';
import styles from './Portfolio.module.css';
import Link from 'next/link';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const myServices = [
    {
        title: "Terapias do corpo",
        category: "SITES",
        link: "https://terapiasdocorpo.com.br/",
        cidade: "Porto Alegre, RS",
        img: "/terapias-do-corpo-desktop.png"
    },
    {
        title: "J.A Segurança Eletrônica",
        category: "SITES",
        link: "https://jasegurancars.com.br/",
        cidade: "Canoas, RS",
        img: "/ja-seguranca-desktop.png"
    },
    {
        title: "Dra. Daniela da Silveira",
        category: "LANDING PAGE",
        link: "https://danidermato.com/",
        cidade: "Canoas, RS",
        img: "/danidermato-desktop.png"
    },
    {
        title: "Pit Stop Centro Automotvo em Canoas",
        category: "LANDING PAGE",
        link: "https://pitstopcanoas.com.br/",
        cidade: "Canoas, RS",
        img: "/pitstopcanoas-desktop.png"
    },
]

export default function PortfolioPage() {

    useRevealOnScroll();

    return (
        <main className={styles.portfolioContainer}>
            <section className={styles.portfolioTitleContainer} data-reveal="animate-fade-up">

                <div className={styles.divWhat}>
                    <div className={styles.divDetail}></div>
                    <span>Portfólio</span>                    
                </div>

                <h1>Resultados reais, <span className='gradient-text'>clientes felizes</span>.</h1>
                <p className='text-soft'>Cada projeto é único. Cada cliente, parceiro. Dá uma olhada no que construímos até agora.</p>
            </section>


            <section className={styles.servicesContainer}>

                <div className={styles.servicesGrid}>

                    {myServices.map((srv) => {
                        return(
                            <div key={srv.link} className={styles.gridCard} data-reveal="animate-fade-up">
                                
                                <div className={styles.cardImg} style={{backgroundImage: `url(${srv.img})`}}></div>
                                <div className={styles.textCard}>
                                    <div className={styles.divTitleCard}>
                                        <h3>{srv.title}</h3>
                                        <span>{srv.cidade}</span>
                                    </div>

                                    <a href={srv.link}
                                    target='_blank' rel='noopener noreferrer' 
                                    className={styles.goToProject}>
                                        <span>Ver Projeto</span>
                                        <BsArrowRight />
                                    </a>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </section>

            <section className={styles.ctaContainer}>
                <h2>Chegou a hora de tirar <span>sua ideia</span> do papel.</h2>
                <p className='text-soft'>Orçamento gratuito em até 24 horas.</p>

                <Link href={'/contato'} className={styles.primaryBtn}>
                    Começar agora
                    <BsArrowRight />
                </Link>
            </section>

        </main>

    )
}

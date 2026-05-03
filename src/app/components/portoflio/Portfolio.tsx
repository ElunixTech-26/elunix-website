import { BsArrowRight } from 'react-icons/bs';
import styles from './Portfolio.module.css';
import Link from 'next/link';
import Image from 'next/image';

export default function Portfolio(){
    return(
        <section className={styles.portofolio}>
            <div className={styles.portofolioContainer}>
                
                <div className={styles.divWhat}>
                    <div className={styles.divDetail}></div>
                    <span>PORTFÓLIO</span>                    
                </div>

                <div className={styles.titleWrapper}>
                    <h1>Resultados reais para <span>negócios reais</span></h1>
                </div>

                <div className={styles.textWrapper}>
                    <p>Cada projeto é desenvolvido sob medida, do design ao SEO.</p>
                    <Link href={'/portfolio'} className={styles.primaryBtn}>
                        <span>Ver Todos</span>
                        <BsArrowRight />
                    </Link>
                </div>


                {/* bento grid */}

                <div className={styles.bentoGrid}>

                    <div className={`${styles.bentoItem} ${styles.item1}`}>
                        <div className={styles.cardImg1}></div>
                        <div className={styles.textCard}>
                            <div className={styles.divTitleCard}>
                                <h3>Terapias do corpo</h3>
                                <span>PORTO ALEGRE, RS</span>
                            </div>

                            <a href="https://terapiasdocorpo.com.br/"
                            target='_blank' rel='noopener noreferrer' 
                            className={styles.goToProject}>
                                <span>Ver Projeto</span>
                                <BsArrowRight />
                            </a>
                        </div>
                    </div>

                    <div className={`${styles.bentoItem} ${styles.item2}`}>
                        <div className={styles.cardImg2}></div>
                        <div className={styles.textCard}>
                            <div className={styles.divTitleCard}>
                                <h3>J.A Segurança Eletrônica</h3>
                                <span>CANOAS, RS</span>
                            </div>
                            <a href="https://jasegurancars.com.br/"
                            target='_blank' rel='noopener noreferrer'
                            className={styles.goToProject}>
                                <span>Ver Projeto</span>
                                <BsArrowRight />
                            </a>
                        </div>
                    </div>

                    <div className={`${styles.bentoItem} ${styles.item3}`}>
                        <div className={styles.cardImg3}></div>
                        <div className={styles.textCard}>
                            <div className={styles.divTitleCard}>
                                <h3>Dra. Daniela da Silveira</h3>
                                <span>CANOAS, RS</span>
                            </div>
                            <a href="https://danidermato.com/"
                            target='_blank' rel='noopener noreferrer'
                            className={styles.goToProject}>
                                <span>Ver Projeto</span>
                                <BsArrowRight />
                            </a>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}
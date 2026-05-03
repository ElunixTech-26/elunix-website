import Link from 'next/link';
import styles from './Footer.module.css';
import { BsBalloon, BsChatDots, BsChatFill, BsEnvelope, BsInstagram, BsLinkedin, BsMailbox, BsMessenger, BsWhatsapp } from 'react-icons/bs';
import { BiSolidMessage, BiSolidMessageAltDots } from 'react-icons/bi';

export default function Footer(){
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>

                <div className={styles.colunaFooter}>
                    <Link href={"/"} className={styles.logoName}>
                        <h3>
                            Elunix 
                            <span>.</span>
                        </h3>
                    </Link>

                    <p className={styles.description}>Sites que convertem. Onde houver busca, você aparece.</p>

                    <div className='flex items-center gap-2'>
                        <a href="mailto:elunixtech@gmail.com" 
                        className={styles.iconFooter}> <BsEnvelope/> </a>
                        <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio."target='_blank' rel='noopener noreferrer'> <BsWhatsapp className={styles.iconFooter}/> </a>
                        <a href="https://www.instagram.com/elunixtech/" target='_blank' rel='noopener noreferrer'> <BsInstagram className={styles.iconFooter}/> </a>
                    </div>
                </div>
                

                <div className={styles.colunaFooter}>
                    <span>SERVIÇOS</span>

                    <nav aria-label='Serviços'>
                        <ul>
                            <li>
                                <Link href={'/services#sites'}>Criação de Sites</Link>
                            </li>
                            <li>
                                <Link href={'/services#landing'}>Landing Pages</Link>
                            </li>
                            <li>
                                <Link href={'/services#seo'}>SEO Local</Link>
                            </li>
                            <li>
                                <Link href={'/services#gmb'}>Google Meu Negócio</Link>
                            </li>
                            <li>
                                <Link href={'/services#manutencao'}>Manutenção</Link>
                            </li>
                            <li>
                                <Link href={'/services#identidade'}>Identidade Web</Link>
                            </li>
                        </ul>
                    </nav>
                </div>


                <div className={styles.colunaFooter}>
                    <span>EMPRESA</span>

                    <nav aria-label='Empresa'>
                        <ul>
                            <li>
                                <Link href={'/portfolio'}>Portfólio</Link>
                            </li>
                            {/* <li>
                                <Link href={'/'}>Sobre</Link>
                            </li> */}
                            <li>
                                <Link href={'/canoasSeo'}>Canoas SEO</Link>
                            </li>
                            <li>
                                <Link href={'/contato'}>Contato</Link>
                            </li>
                        </ul>
                    </nav>
                </div>



                <div className={styles.ultCol}>
                    <span>CONTATO</span>
                    <p>Canoas, RS - Brasil</p>
                    <a href="mailto:elunixtech@gmail.com" target='_blank' rel='noopener noreferrer'>elunixtech@gmail.com</a>
                    <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio." target='_blank' rel='noopener noreferrer'>+55 51 993936710</a>

                    <p className={styles.accentText}>Atendimento remoto para empresas em qualquer lugar do Brasil.</p>
                </div>

            </div>

            <div className={`${styles.copy} flex justify-between items-center mt-8`}>
                <span>© 2026 Elunix · Todos os direitos reservados.</span>
                <span>Developed By Elunix</span>
            </div>

        </footer>
    )
}
'use client'

import Link from "next/link";
import styles from './Header.module.css';
import { useState } from "react";
import { BsChatFill } from "react-icons/bs";

export default function Header(){

    const [isMenuOpen , setIsMenuOpen] = useState(false);

    // função para fechar o menu ao clicar em algum link 
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
        <header className={styles.header}>
            <div className={styles.headerContainer}>
                <Link href={"/"} className={styles.logoName}>
                    <h3>
                        Elunix 
                        <span>.</span>
                    </h3>
                </Link>

                <nav className="hidden md:block">
                    <ul className={styles.navList}>
                        <li>
                            <Link className={styles.navLink} href={'/'}>Home</Link>
                        </li>
                        <li>
                            <Link className={styles.navLink} href={'/services'}>Serviços</Link>
                        </li>
                        <li>
                            <Link className={styles.navLink} href={'/portfolio'}>Portfólio</Link>
                        </li>
                        {/* <li>
                            <Link className={styles.navLink} href={'/'}>Sobre</Link>
                        </li> */}
                        <li>
                            <Link className={styles.navLink} href={'/contato'}>Contato</Link>
                        </li>
                    </ul>
                </nav>

                <div className="hidden md:block">
                    <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.whatsappBtn}`}>
                        <BsChatFill/>
                        Whatsapp
                    </a>
                </div>

                
                {/* Hamburger Button */}
                <button
                    className={`${styles.menuToggle} ${isMenuOpen ? styles.active : ""}`} 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? "Fechar Menu" : "Abrir Menu"}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                
                {/* Mobile Menu */}
                <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuActive : ""}`}>
                    <ul>
                        <li><Link href="/#" onClick={closeMenu}>Home</Link></li>
                        <li><Link href="/services" onClick={closeMenu}>Serviços</Link></li>
                        <li><Link href="/portfolio"onClick={closeMenu}>Portfólio</Link></li>
                        {/* <li><Link href="/" onClick={closeMenu}>Sobre</Link></li> */}
                        <li><Link href="/contato" onClick={closeMenu}>Contato</Link></li>

                        <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio."
                        target="_blank"
                        rel="noopener noreferrer" className={`${styles.whatsappBtn}`}>Whatsapp</a>
                    </ul>
                </div>
            </div>
        </header>
        </>
    )
}


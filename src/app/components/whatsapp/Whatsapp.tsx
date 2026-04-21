import { BsWhatsapp } from "react-icons/bs";
import styles from './Whatsapp.module.css';

export default function Whatsapp(){
    return (
        <div className={styles.whatsapp}>
            <div className={styles.popover}>Fale conosco agora 👋</div>
            <a
            href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp" >
                <BsWhatsapp className={styles.icon}/>
            </a>
        </div>
    )
}
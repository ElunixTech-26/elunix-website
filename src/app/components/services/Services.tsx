import { BsArrowRight, BsBullseye, BsCodeSlash, BsGear, BsGeoAltFill, BsPalette, BsPaletteFill, BsSearch } from 'react-icons/bs';
import styles from './Services.module.css';
import Link from 'next/link';

const serviceCard = [
    {
        icon: BsCodeSlash,
        title: 'Criação de Sites',
        description: 'Sites institucionais profissionais em Next.js — performance, design system e total controle do conteúdo.', 
        tags: ['Next.js', 'SEO', 'Responsivo'] 
    },
    {
        icon: BsBullseye,
        title: 'Landing Pages',
        description: 'Páginas de alta conversão para campanhas, serviços e lançamentos. Testadas, medidas e otimizadas.', 
        tags: ['Alta conversão', 'Otimizado', 'Rápido'] 
    },
    {
        icon: BsSearch,
        title: 'SEO Local',
        description: 'Otimização para aparecer no Google de Canoas, Porto Alegre e região metropolitana.', 
        tags: ['Google', 'Ranking', 'Tráfego'] 
    },
    {
        icon: BsGeoAltFill,
        title: 'Google Meu Negócio',
        description: 'Criação, otimização e gestão contínua do perfil GMB, mais chamadas, rotas e visitas.', 
        tags: ['GMB', 'Avaliações', 'Local'] 
    },
    {
        icon: BsGear,
        title: 'Manutenção de Sites',
        description: 'Suporte técnico, atualizações, novos conteúdos e melhorias contínuas mês a mês.', 
        tags: ['Suporte', 'Updates', 'Segurança'] 
    },
    {
        icon: BsPaletteFill,
        title: 'Identidade Visual Web',
        description: 'Paleta de cores, tipografia e guia de estilos personalizado para o seu site.', 
        tags: ['Design', 'Branding', 'UI/UX'] 
    },
]

export default function Services(){
    return(
        <section className={styles.services}>
            <div className={styles.servicesContainer}>

                <div className={styles.divWhat}>
                    <div className={styles.divDetail}></div>
                    <span>O QUE FAZEMOS</span>                    
                </div>

                <div className={styles.titleWrapper}>
                    <h1>Tudo que seu negócio precisa para <span>crescer online</span></h1>
                </div>

                <div className={styles.serviceGrid}>

                    {serviceCard.map((service, index) => {

                        const Icon = service.icon;

                        return (
                            <div key={index}
                                className={styles.serviceCard}>
                                <Icon className={styles.cardIcon}/>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>

                                <div className={styles.tagDiv}>
                                    {service.tags.map((tag, index) => {
                                        return (
                                            <div key={index} className={styles.tag}>
                                                <span>{tag}</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className={styles.divLine}></div>

                                <Link href={'/'} 
                                className={styles.saibaMaisDiv}>
                                    <span>Saiba Mais</span>
                                    <BsArrowRight/>
                                </Link>

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    )
}
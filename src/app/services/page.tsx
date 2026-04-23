'use client'

import Link from 'next/link';
import styles from './Services.module.css';
import { useEffect, useState } from 'react';
import { BsArrowRight, BsBullseye, BsCheck, BsCodeSlash, BsGear, BsGeoAltFill, BsPaletteFill, BsSearch } from 'react-icons/bs';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

  const services = [
    {
      id: "sites",
      icon: BsCodeSlash,
      name: "Criação de Sites",
      tagline: "Sites institucionais em Next.js, construídos do zero.",
      description:
        "Desenvolvemos sites institucionais completos, modernos e responsivos, com foco em performance e experiência do usuário. Cada site é único e desenvolvido para representar sua marca com excelência.",

        // opção 2 de texto
        // "Nada de templates WordPress engessados. Desenvolvemos seu site com código próprio, design system consistente e performance de verdade. Cada pixel pensado para converter visitante em cliente."
      includes: [
        "Design exclusivo e responsivo",
        "CMS para você editar",
        "Otimização de velocidade e performance",
        "SEO técnico implementado",
        "Integração com Google Analytics",
        "Código próprio em Next.js",
      ],
      technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
      pricing: "a partir de R$ 1.500,00",
    },
    {
      id: "landing",
      icon: BsBullseye,
      name: "Landing Pages",
      tagline: "Páginas focadas em conversão e resultados",
      description:
        "Uma landing page não é um site menor, é uma página de decisão. Construímos landing pages medidas, testadas e otimizadas para um único objetivo: gerar lead ou venda.",
      includes: [
        "Design orientado a conversão",
        "Copywriting estratégico incluído",
        "Formulários otimizados para leads",
        "Integração com ferramentas de email marketing",
        "Testes A/B configurados",
        "Analytics e rastreamento de conversões",
      ],
      technologies: ["Next.js", "Motion", "Analytics", "Conversion Tools"],
      pricing: "a partir de R$ 600,00",
    },
    {
      id: "seo",
      icon: BsSearch,
      name: "SEO Local",
      tagline: "Apareça quando alguém busca pelo seu serviço na sua cidade.",
      description:
        "SEO local é a diferença entre telefone tocando e telefone mudo. Otimizamos seu site, seu GMB e seus sinais locais para aparecer no topo quando o cliente da sua região buscar.",
      includes: [
        "Auditoria técnica de SEO completa",
        "Otimização de palavras-chave locais",
        "Schema LocalBusiness",
        "Link building local estratégico",
        "Relatórios mensais de desempenho",
        "Monitoramento de rankings",
      ],
      technologies: ["Google Search Console", "Analytics", "Schema Markup", "Technical SEO"],
      pricing: "a partir de R$ 790/mês",
    },
    {
      id: "gmb",
      icon: BsGeoAltFill,
      name: "Google Meu Negócio",
      tagline: "Mais chamadas, mais rotas, mais clientes chegando.",
      description:
        "Seu perfil no Google Maps é muitas vezes o primeiro (e único) contato que um cliente terá com seu negócio. Criamos, otimizamos e cuidamos dele para extrair o máximo.",
      includes: [
        "Criação ou otimização do perfil GMB",
        "Verificação e configuração completa",
        "Gestão de avaliações e respostas",
        "Publicação de posts semanais",
        "Otimização de fotos e descrições",
        "Relatórios de insights mensais",
      ],
      technologies: ["Google My Business", "Local SEO", "Google Maps"],
      pricing: "a partir de R$ 490/mês",
    },
    {
      id: "manutencao",
      icon: BsGear,
      name: "Manutenção de Sites",
      tagline: "Seu site sempre atualizado, seguro e funcionando",
      description:
        "Planos de manutenção contínua para garantir que seu site esteja sempre funcionando perfeitamente, atualizado e seguro. Suporte técnico profissional quando você precisar.",
      includes: [
        "Updates de segurança",
        "Backup automático semanal",
        "Monitoramento de uptime 24/7",
        "Suporte técnico prioritário",
        "Correções e ajustes de conteúdo",
        "Relatório mensal de status",
      ],
      technologies: ["Monitoring Tools", "Security", "Vercel", "Support"],
      pricing: "a partir de R$ 290/mês",
    },
    {
      id: "identidade",
      icon: BsPaletteFill,
      name: "Identidade Visual Web",
      tagline: "Design system completo para seu site",
      description:
        "Criamos uma identidade visual coesa e profissional para seu site, incluindo paleta de cores, tipografia, componentes e guia de estilos. Tudo documentado para manter consistência.",
      includes: [
        "Paleta de cores personalizada",
        "Seleção de tipografia premium",
        "Biblioteca de componentes UI",
        "Guia de estilos completo",
        "Ícones e elementos gráficos",
        "Mockups de apresentação",
      ],
      technologies: ["Figma", "Design Systems", "UI/UX", "Branding"],
      pricing: "a partir de R$ 690,00",
    },
  ];


export default function Services(){

    const [activeService, setActiveService] = useState("sites");
    useRevealOnScroll();
 
    return (
        <main className={styles.services}>

        <div className={styles.titleContainerWrapper} data-reveal="animate-slide-in-left">
            <div className={styles.titleContainer}>
                <h1>Tudo que seu negócio precisa <span>online</span></h1>
                <p>Serviços pensados para trabalhar juntos. Escolha um, combine, ou contrate tudo como um pacote único.</p>
            </div>
        </div>


            <nav className={styles.nav}>
                <ul className={styles.navList}>
                    {services.map((service) => {
                        return (
                            <li key={service.id}>
                                <button onClick={() => {
                                    setActiveService(service.id);
                                    document.getElementById(service.id)?.scrollIntoView({ behavior: "smooth", block: "start" }) 
                                } }
                                className={styles.serviceNavBtn} 
                                style={{ 
                                        color:  activeService === service.id ? "var(--color-primary)" : "",
                                        border:  activeService === service.id ? "1px solid var(--color-primary)" : "" 
                                    }}>
                                    {service.name}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </nav>


            <section className={styles.serviceSectionContainer}>
                {services.map((service, index) => {
                    const Icon = service.icon
                    return (
                        <div key={service.id} id={service.id} data-reveal="animate-fade-up" className={`${styles.serviceCorner} ${index % 2 === 0 ? styles.row : styles.rowReverse}`} 
                        style={{ background: index % 2 === 0 ? "var(--color-bg-main)" : "var(--color-bg-soft)" }}>

                            <div className={styles.serviceCornerFirstDiv}>
                                <Icon className={styles.icon}> </Icon>
                                <h2>{service.name}</h2>
                                <i className='text-lg text-white'>{service.tagline}</i>
                                <p>{service.description}</p>

                                <div className={styles.techTagContainer}>
                                    {service.technologies.map((tec, index) => {
                                        return (
                                            <div key={index} className={styles.serviceTechTag}>
                                                <span>{tec}</span>
                                            </div>
                                        )
                                    })}
                                </div>

                                <div className={styles.divCtaService} >
                                    <Link href={"/"} className={styles.goToContactDiv}>
                                        <span>Solicitar esse serviço</span>
                                        <BsArrowRight /> 
                                    </Link>

                                    <div className={styles.divInvestimentoValue}>
                                        <span className='text-soft'>INVESTIMENTO</span>
                                        <span className={styles.priceText}>{service.pricing}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.serviceCornerSecondDiv}>
                                <div className={styles.includesDiv} style={{background: index % 2 === 0 ? "var(--color-bg-soft)" : "var(--color-bg-card)" }}>
                                    <span className='text-soft'>O QUE ESTÁ INCLUÍDO</span>
                                    <div className={styles.includesGrid}>
                                        {service.includes.map((include, index) => {
                                            return (
                                                <div key={index} className='flex items-center gap-4'>
                                                    <BsCheck className={styles.iconSecondary}/>
                                                    <span>{include}</span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>

                        </div>
                    )
                })}
            </section>

            <div className={styles.mainPageCta}>
                <h2>Não sabe por onde começar?</h2>
                <p>Fazemos uma conversa gratuita de 30 minutos para entender seu negócio e recomendar o caminho.</p>
                <Link href={'/'} className={styles.goToContactDiv}>
                    <span>Agendar conversa gratuita</span>
                    <BsArrowRight />
                </Link>
            </div>

        </main>
    )
}
'use client'

import { BsArrowRight, BsChatFill, BsGeoAltFill, BsPlus, BsSearch } from 'react-icons/bs';
import styles from './Contato.module.css';
import { useState } from 'react';

const faq = [
    {
        pergunta: "Quanto custa um site?",
        resposta: "Depende do escopo. Depois de uma conversa rápida sobre o seu negócio, você recebe uma proposta com escopo e valor fechados, em até 24h após o briefing."
    },
    {
        pergunta: "Quanto tempo leva?",
        resposta: "Landing page: 5 a 7 dias úteis. Site institucional: 2 a 4 semanas. E-commerce: 4 a 8 semanas. Prazos confirmados no contrato."
    },
    {
        pergunta: "O que está incluído?",
        resposta: "Design, desenvolvimento, hospedagem no primeiro ano, CMS para você editar, SEO técnico, configuração de Analytics, e 30 dias de suporte grátis pós-entrega."
    },
    {
        pergunta: "E revisões & melhorias?",
        resposta: "Incluídas até 3 rodadas de ajustes em cada etapa (design e desenvolvimento). Depois disso, é cobrado à parte"
    },
    {
        pergunta: "Atende fora de Canoas?",
        resposta: "Sim. Atendo toda a região metropolitana de Porto Alegre presencialmente e o Brasil inteiro remoto."
    }
]

export default function Contato(){
    const [abertas, setAbertas] = useState<number[]>([]);

    const toggle = (index: number) => {
        setAbertas(prev => prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index])
    }

    const [form, setForm] = useState({
        nome: '',
        email: '',
        telefone: '',
        servico: '',
        mensagem: ''
    });
    const [enviando, setEnviando] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    async function enviarForm(e: React.FormEvent) {
        e.preventDefault();

        if (!form.nome || !form.email || !form.mensagem) {
            alert('Preencha nome, e-mail e mensagem.');
            return;
        }

        setEnviando(true);
        try {
            const res = await fetch('/api/contato', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (!res.ok) throw new Error('Falha no envio');
            alert('Mensagem enviada! Respondo em até 24h.');
            setForm({ nome: '', email: '', telefone: '', servico: '', mensagem: '' });
        } catch (err) {
            alert('Erro ao enviar. Tenta pelo WhatsApp?');
        } finally {
            setEnviando(false);
        }
    }

    return(
        <section className={styles.contato}>
            <div className={styles.contatoContainer}>

                <div className={styles.firstDiv}>
                    <h1 className={styles.titleSection}>Vamos criar algo <span>incrível</span> juntos.</h1>
                    <p className='mt-8 '>Envie uma mensagem com um breve resumo do seu projeto. Respondo em até 24 horas com uma proposta inicial ou um convite para conversarmos.</p>

                    <div className='flex flex-col gap-4 mt-6'>
                        <div className={styles.firstCard}>
                            <BsChatFill size={40} className={styles.wppIcon}/>
                            <div className='flex flex-col'>
                                <span className={styles.softText}>Whatsapp</span>
                                <span className='font-bold'>+55 51 993936710</span>
                            </div>
                        </div>

                        <div className={styles.firstCard}>
                            <BsGeoAltFill size={40} className={styles.iconCard}/>
                            <div className='flex flex-col'>
                                <span className={styles.softText}>Endereço</span>
                                <span className='font-bold'>Canoas, RS — Brasil</span>
                            </div>
                        </div>

                        <div className={styles.firstCard}>
                            <BsSearch size={40} className={styles.iconCard}/>
                            <div className='flex flex-col'>
                                <span className={styles.softText}>Resposta</span>
                                <span className='font-bold'>Em até 24h · Dias úteis</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.faqContainer}>
                        <h4 className='text-soft mb-4'>PERGUNTAS FREQUENTES</h4>

                        <div className='flex flex-col gap-4'>
                            {faq.map((faq, index) => {
                                const aberta = abertas.includes(index);
                                return (
                                    <div key={index} onClick={() => toggle(index)} className={styles.faqCard}>
                                        <div className='flex flex-col'>
                                            <div className='flex justify-between'>
                                                <span>{faq.pergunta}</span>
                                                <BsPlus className={`primary-color ${styles.icon} ${aberta ? styles.iconAberto : ''}`}/>
                                            </div>
                                            <div className={`${styles.respostaWrapper} ${aberta ? styles.aberta : ''}`}>
                                                <div className={styles.respostaInner}>
                                                    <span className='text-sm font-medium tracking-tight'>{faq.resposta}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                </div>

                <div className={styles.secondDiv}>
                    <form className={styles.form} onSubmit={enviarForm}>

                        <div className='flex flex-col gap-2'>
                            <span className='font-semibold tracking-wider'>FORMULÁRIO DE CONTATO</span>
                            <div className='div-line'></div>
                        </div>
                        
                        <div className={styles.nameEmailGroup}>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor="nome">NOME</label>
                                <input type="text" placeholder='Seu nome' id='nome' value={form.nome} onChange={handleChange} />  
                            </div>
                        
                            <div className='flex flex-col gap-2'>
                                <label htmlFor="email">E-MAIL</label>
                                <input type="email" placeholder='Seu e-mail' id='email' value={form.email} onChange={handleChange}/>  
                            </div>
                        </div>
                        
                        <div className={styles.phoneServiceGroup}>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor="telefone">TELEFONE</label>
                                <input type="tel" placeholder='(51) 99999-9999' id='telefone' value={form.telefone} onChange={handleChange}/>  
                            </div>

                            <div className='flex flex-col gap-2'>
                                <label htmlFor="servico">TIPO DE NEGÓCIO</label>
                                <select id="servico" value={form.servico} onChange={handleChange}>
                                    <option value="">Selecione um serviço</option>
                                    <option value="localService">Serviço Local</option>
                                    <option value="ecommerce">E-commerce</option>
                                    <option value="saude">Clínica / Saúde</option>
                                    <option value="alimentacao">Alimentação</option>
                                    <option value="outro">Outro</option>
                                </select>
                            </div>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="mensagem">MENSAGEM</label>
                            <textarea id="mensagem" placeholder='Conte um pouco sobre seu negócio e o que você precisa..' value={form.mensagem} onChange={handleChange}></textarea>
                        </div>

                        <div className={styles.primaryBtn}>
                            <button type='submit' disabled={enviando}>
                                {enviando ? "Enviando..." : "Enviar Mensagem"}
                            </button>
                            <BsArrowRight />
                        </div>
                        <span>Ou <a href="https://wa.me/+5551993936710?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Elunix%20%0A%0AGostaria%20de%20entender%20melhor%20como%20voc%C3%AAs%20podem%20ajudar%20a%20estruturar%20e%20fortalecer%20meu%20neg%C3%B3cio." target='_blank'>fale direto no Whatsapp</a></span>

                    </form>
                </div>

            </div>
        </section>
    )
}
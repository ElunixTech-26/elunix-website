"use client";

import { useEffect, useState } from "react";
import { BsSearch, BsStarFill, BsTelephone, BsSignpost2, BsWhatsapp, BsGeoAltFill } from "react-icons/bs";
import styles from "./HeroPhone.module.css";

// Cada volta do loop é um nicho diferente. O resultado é sempre o "Seu Negócio":
// quem visita o site se enxerga ali, seja qual for o ramo.
const NICHOS = [
  { busca: "dentista perto de mim", categoria: "Dentista" },
  { busca: "mecânica perto de mim", categoria: "Oficina mecânica" },
  { busca: "salão de beleza perto de mim", categoria: "Salão de beleza" },
  { busca: "loja de roupas perto de mim", categoria: "Loja de roupas" },
];

// Linha do tempo de uma volta (ms). fase: 0 digitando, 1 resultado, 2 mapa, 3 mensagem, 4 saindo
const DIGITA_POR_LETRA = 55;
const PAUSA_APOS_DIGITAR = 350;
const TEMPOS = [0, 800, 1000, 2600, 500]; // duração de cada fase depois da digitação

export default function HeroPhone() {
  const [indice, setIndice] = useState(0);
  const [letras, setLetras] = useState(0);
  const [fase, setFase] = useState(0);
  const [reduzido, setReduzido] = useState(false);

  const nicho = NICHOS[indice];

  // Quem pediu menos movimento no sistema vê a cena final parada, sem loop.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduzido(true);
      setLetras(NICHOS[0].busca.length);
      setFase(3);
    }
  }, []);

  useEffect(() => {
    if (reduzido) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const busca = NICHOS[indice].busca;

    setLetras(0);
    setFase(0);

    // 1) digitação, letra por letra
    for (let i = 1; i <= busca.length; i++) {
      timers.push(setTimeout(() => setLetras(i), i * DIGITA_POR_LETRA));
    }

    // 2) fases seguintes, encadeadas
    let t = busca.length * DIGITA_POR_LETRA + PAUSA_APOS_DIGITAR;
    for (let f = 1; f <= 4; f++) {
      const alvo = f;
      timers.push(setTimeout(() => setFase(alvo), t));
      t += TEMPOS[f];
    }

    // 3) próximo nicho
    timers.push(setTimeout(() => setIndice((n) => (n + 1) % NICHOS.length), t));

    return () => timers.forEach(clearTimeout);
  }, [indice, reduzido]);

  const ativo = (f: number) => (fase >= f && fase < 4 ? styles.on : "");

  return (
    <div className={styles.celular} aria-hidden="true">
      <div className={styles.tela}>
        <div className={styles.ilha} />

        {/* Notificação do WhatsApp descendo do topo */}
        <div className={`${styles.notificacao} ${ativo(3)}`}>
          <span className={styles.notifIcone}>
            <BsWhatsapp />
          </span>
          <div>
            <strong>Novo cliente</strong>
            <p>Oi! Achei vocês no Google, vocês atendem hoje?</p>
          </div>
        </div>

        {/* Barra de busca */}
        <div className={styles.busca}>
          <BsSearch className={styles.lupa} />
          <span className={styles.texto}>
            {nicho.busca.slice(0, letras)}
            <span className={`${styles.cursor} ${fase > 0 ? styles.cursorOff : ""}`} />
          </span>
        </div>

        <div className={`${styles.abas} ${fase >= 1 && fase < 4 ? styles.abasOn : ""}`}>
          <span className={styles.abaAtiva}>Todos</span>
          <span>Maps</span>
          <span>Imagens</span>
        </div>

        {/* Card do resultado */}
        <div className={`${styles.resultado} ${ativo(1)}`}>
          <span className={styles.patrocinio}>Melhor resultado</span>
          <h4>Seu Negócio</h4>
          <div className={styles.nota}>
            <span>4,9</span>
            <span className={styles.estrelas}>
              {[...Array(5)].map((_, i) => (
                <BsStarFill key={i} />
              ))}
            </span>
            <span className={styles.qtd}>(128)</span>
          </div>
          <p className={styles.categoria}>
            {nicho.categoria} · 1,2 km
          </p>
          <p className={styles.aberto}>
            <b>Aberto agora</b> · fecha às 19h
          </p>
          <div className={styles.acoes}>
            <span>
              <BsTelephone /> Ligar
            </span>
            <span>
              <BsSignpost2 /> Rotas
            </span>
            <span className={styles.acaoWpp}>
              <BsWhatsapp /> WhatsApp
            </span>
          </div>
        </div>

        {/* Mapa com o pin caindo */}
        <div className={`${styles.mapa} ${ativo(2)}`}>
          <div className={styles.ruas} />
          <BsGeoAltFill className={styles.pin} />
          <span className={styles.sombraPin} />
          <span className={styles.voce} />
        </div>
      </div>
    </div>
  );
}

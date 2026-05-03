"use client";

export default function CardSeo() {
  return (
    <>
      <div className="map-card">
        {/* Badge de coordenadas */}
        <div className="coord-badge">
          <span className="coord-dot" />
          LAT -29.917 / LNG -51.183
        </div>

        {/* SVG do mapa */}
        <svg className="map-svg" viewBox="0 0 560 700" preserveAspectRatio="none">
          {/* Linha diagonal roxa */}
          <path className="line line-purple" d="M 60 700 L 560 100" />

          {/* Linha quase horizontal ciano */}
          <path className="line line-cyan" d="M 0 380 L 560 420" />

          {/* Ponto central (Canoas) */}
          <g transform="translate(310, 388)">
            <circle className="point-halo" r="32" />
            <circle className="point-pulse" r="14" />
            <circle className="point-outer" r="14" />
            <circle className="point-inner" r="6" />
          </g>
        </svg>

        {/* Rodapé com área de atuação */}
        <div className="area-info">
          <p className="area-label">Área de atuação</p>
          <p className="area-title">Canoas · Região Metropolitana</p>
          <p className="area-cities">Porto Alegre · Esteio · Sapucaia · Gravataí</p>    
        </div>
      </div>

      <style jsx>{`
        .map-card {
          position: relative;
          width: 100%;
          max-width: 560px;
          aspect-ratio: 4 / 5;
          background: #0d1020;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 20px;
          overflow: hidden;
          color: #fff;
          max-height: 500px;
        }

        .map-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }

        .map-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            transparent 40%,
            rgba(10, 13, 26, 0.5) 100%
          );
          pointer-events: none;
        }

        .coord-badge {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #0a0d1a;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 999px;
          padding: 8px 16px;
          font-family: "SF Mono", Menlo, Consolas, monospace;
          font-size: 11px;
          letter-spacing: 0.05em;
          color: #d4d4d8;
        }

        .coord-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px #22c55e;
          flex-shrink: 0;
          animation: blink 2s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .map-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .line {
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          animation: draw 3s ease-out forwards;
        }
        .line-purple {
          stroke: #6366f1;
          animation-delay: 0.4s;
        }
        .line-cyan {
          stroke: #22d3ee;
          stroke-width: 1.5;
          opacity: 0.7;
          animation-delay: 0.8s;
        }

        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }

        .point-halo {
          fill: #6366f1;
          opacity: 0;
          animation: haloFade 1s ease-out 1.5s forwards;
          filter: blur(12px);
        }
        @keyframes haloFade {
          to { opacity: 0.35; }
        }

        .point-outer {
          fill: rgba(99, 102, 241, 0.4);
          opacity: 0;
          animation: pointAppear 0.5s ease-out 1.7s forwards;
        }
        .point-inner {
          fill: #a5b4fc;
          opacity: 0;
          animation: pointAppear 0.5s ease-out 1.9s forwards;
        }
        @keyframes pointAppear {
          to { opacity: 1; }
        }

        .point-pulse {
          fill: none;
          stroke: #818cf8;
          stroke-width: 1.5;
          transform-origin: center;
          transform-box: fill-box;
          opacity: 0;
          animation: pulse 3s ease-out 2.2s infinite;
        }
        @keyframes pulse {
          0%   { transform: scale(0.4); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }

        .area-info {
          position: absolute;
          bottom: 20px;
          left: 20px;
          right: 20px;
          z-index: 2;
          background: rgba(10, 13, 26, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 18px 20px;
        }

        .area-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #71717a;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .area-title {
          font-size: 18px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 4px;
        }

        .area-cities {
          font-size: 13px;
          color: #a1a1aa;
        }
      `}</style>
    </>
  );
}

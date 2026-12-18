// Quadro "Treinar pelos limiares é treinar com segurança" (texto e figura conforme as
// apresentações de 14/12/2026): a curva da reavaliação desloca para a direita e as zonas se ajustam.

export default function SegurancaTreino() {
  return (
    <div className="mt-10 rounded-3xl p-6 lg:p-10" style={{ background: '#111111', border: '1px solid rgba(75,123,245,0.3)' }}>
      <span className="font-sans text-xs uppercase tracking-widest" style={{ color: '#7BA7E8' }}>Segurança do treino</span>
      <h3 className="font-sans font-bold text-white mt-3 mb-4 leading-tight" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.9rem)' }}>
        Treinar pelos limiares é treinar com segurança.
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-center">
        <p className="text-white/55 text-sm leading-relaxed">
          A intensidade é um dos fatores que mais determinam o grau de adaptação ao treino, mas também o que mais aumenta o risco.
          Treinar acima do limiar aumenta a produção de radicais livres e a peroxidação lipídica, o que pode prejudicar
          a função mitocondrial e derrubar o desempenho: o caminho do overtraining. Zonas medidas no próprio atleta dosam
          a intensidade, e a reavaliação ajusta as zonas quando a curva se desloca.
        </p>
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }} role="img"
          aria-label="Curva de lactato da avaliação e da reavaliação, deslocada para a direita">
          <line x1="40" y1="190" x2="380" y2="190" stroke="rgba(255,255,255,0.2)" />
          <line x1="40" y1="20" x2="40" y2="190" stroke="rgba(255,255,255,0.2)" />
          <path d="M 50 175 C 120 172, 170 165, 210 140 C 240 118, 260 80, 285 35" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 80 175 C 150 172, 200 165, 240 140 C 270 118, 290 80, 315 35" fill="none" stroke="#4B7BF5" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="210" y1="140" x2="210" y2="190" stroke="rgba(255,255,255,0.45)" strokeDasharray="4 3" />
          <line x1="240" y1="140" x2="240" y2="190" stroke="#4B7BF5" strokeDasharray="4 3" />
          <path d="M 214 205 L 236 205" stroke="#7BA7E8" strokeWidth="1.5" markerEnd="url(#seta)" />
          <defs><marker id="seta" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7BA7E8" /></marker></defs>
          <text x="200" y="215" textAnchor="end" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="DM Sans, sans-serif">limiar</text>
          <text x="60" y="30" fill="rgba(255,255,255,0.45)" fontSize="10" fontFamily="DM Sans, sans-serif">avaliação</text>
          <text x="330" y="60" fill="#4B7BF5" fontSize="10" fontFamily="DM Sans, sans-serif">reavaliação</text>
          <text x="380" y="205" textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="DM Sans, sans-serif">intensidade</text>
          <text x="14" y="110" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="DM Sans, sans-serif" transform="rotate(-90, 14, 110)">lactato</text>
        </svg>
      </div>
    </div>
  )
}

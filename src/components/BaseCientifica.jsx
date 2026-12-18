// Seção "Base científica" (Home): o fundador, três décadas de pesquisa e os artigos.
// Conteúdo conforme a página 11 das apresentações de 14/12/2026 e a revisão do Pedro.
// O número de artigos do fundador está em aberto (40 ou 51): por isso não aparece aqui.

const MARCOS = [
  { ano: '1995', titulo: 'Triatletas · ciclismo, corrida e natação', texto: 'Limiar de lactato medido nas três modalidades do triatlo. Primeiros estudos do fundador, base da camada de fisiologia.' },
  { ano: '1996', titulo: 'Teste de campo no ciclismo', texto: 'Um teste de campo estimou o limiar com correlação de 0,95 a 0,96 com o laboratório. Revista Motriz 1996;2(1):26–31.' },
  { ano: '2018', titulo: 'Treino de ciclistas treinados', texto: 'Cerca de 10% de melhora em 12 semanas, acompanhada pelos limiares. J Sports Sci Med 2018;17(1):117–123.' },
  { ano: '2022–2026', titulo: 'Metabolômica e vídeo', texto: 'Metabolômica com atletas (Salgueiro et al., Metabolomics, 2025) e vídeo de baixo custo validado para medir o movimento (Sousa et al., Sports Biomechanics, 2025).' },
]

export default function BaseCientifica() {
  return (
    <section id="base-cientifica" className="py-16 lg:py-24 xl:py-32 px-5 md:px-6" style={{ background: '#0A0A0A' }}>
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-12 lg:mb-16 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: '#4B7BF5' }}>Base científica</span>
          <h2 className="font-sans font-bold text-white mt-3 leading-tight" style={{ fontSize: 'clamp(1.6rem, 3.8vw, 2.8rem)' }}>
            A ciência e a equipe{' '}
            <span style={{ color: '#4B7BF5' }}>por trás do laudo.</span>
          </h2>
          <p className="text-white/50 mt-4 leading-relaxed" style={{ fontSize: '1rem' }}>
            O laudo da Veltron vem de estudos do fundador, publicados ao longo de três décadas de pesquisa com atletas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-9">
          {MARCOS.map((m) => (
            <div key={m.ano} className="pt-6" style={{ borderTop: '1px solid rgba(75,123,245,0.25)' }}>
              <span className="font-mono text-xs tracking-widest" style={{ color: '#7BA7E8' }}>{m.ano}</span>
              <h3 className="font-sans font-bold text-white mt-1 mb-2" style={{ fontSize: '1.1rem' }}>{m.titulo}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{m.texto}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl p-6 lg:p-8" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="font-sans font-bold text-white text-lg">Prof. Dr. Pedro Balikian Junior</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mt-1">Sócio · Direção científica</p>
          <p className="text-white/55 text-sm leading-relaxed mt-3">
            Professor da UFAL (IEFE), com pós-doutorado. Fisiologia do exercício, biomecânica e pesquisa translacional.
          </p>
          <p className="text-white/40 text-xs leading-relaxed mt-4">
            Incubada na UFAL (INCUBAL); metabolômica com a GENIKA Multiômicas; inteligência artificial e biomecânica com o EDGE (UFAL) e a USP.
            Fonte dos artigos: Currículo Lattes do fundador (13/06/2025).
          </p>
        </div>
      </div>
    </section>
  )
}

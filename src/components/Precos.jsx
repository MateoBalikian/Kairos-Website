import { ArrowRight } from 'lucide-react'

// Preços do site — Tabela Consolidada Veltron v1.6 (09/12/2026), com a revisão de 10/12/2026 (Tri = versão de uma
// modalidade + R$ 700; Veltron Cycling AI só no ciclismo). Mesmo bloco nas páginas Corrida, Natação e Ciclismo:
// mudou preço, muda só aqui. `ciclismo` mostra o card do Veltron Cycling AI.

const irParaAgendar = (e) => {
  e.preventDefault()
  const t = document.getElementById('agendar')
  if (t && window.lenis) window.lenis.scrollTo(t, { duration: 1.4 })
  else if (t) t.scrollIntoView({ behavior: 'smooth' })
}

const AVULSAS = [
  {
    selo: 'Essencial', preco: 'R$350', titulo: 'Avaliação Essencial',
    frase: 'a sua técnica analisada no vídeo',
    texto: 'Vídeo da sua técnica analisado por IA + laudo com os pontos de ajuste.',
    foco: 'Foco: técnica e ajustes essenciais.',
    itens: ['Análise biomecânica por IA (vídeo)', 'Laudo com os pontos de ajuste', 'Comparação com faixas de referência', 'Orientações práticas'],
    ideal: 'Ideal para quem está começando ou quer revisar a técnica.',
    botao: 'QUERO MINHA AVALIAÇÃO',
  },
  {
    selo: 'Performance', destaque: 'Melhor custo-benefício', preco: 'R$690', titulo: 'Avaliação Performance',
    frase: 'técnica no vídeo + curva de lactato no sangue',
    texto: 'Análise biomecânica completa por IA + curva de lactato com vários pontos + relatório com zonas e recomendações.',
    foco: 'Foco: otimização real de treinos.',
    itens: ['Análise biomecânica completa por IA', 'Curva de lactato com múltiplos pontos', 'Zonas de treino pelos seus limiares', 'Recomendações de prescrição'],
    ideal: 'Ideal para ciclistas, corredores e nadadores em evolução.',
    botao: 'QUERO MINHA AVALIAÇÃO',
  },
  {
    selo: 'Só ciclismo', preco: 'R$840', titulo: 'Veltron Cycling AI', soCiclismo: true,
    frase: 'a Performance + Wingate, em sessão separada',
    texto: 'Tudo da Avaliação Performance, mais o teste de Wingate de potência máxima, feito em outra sessão.',
    foco: 'Foco: retrato completo do seu desempenho no pedal.',
    itens: ['Tudo da Avaliação Performance', 'Teste de Wingate (potência máxima)', 'Wingate em sessão separada', 'Relatório técnico integrado'],
    ideal: 'Ideal para ciclistas que competem e querem o retrato mais completo.',
    botao: 'QUERO MINHA AVALIAÇÃO',
  },
  {
    selo: 'Metabolômica', preco: 'R$1.450', titulo: 'Metabolômica Fitness 11',
    frase: 'painel de saliva com 11 metabólitos',
    texto: 'Leitura de 11 metabólitos da sua saliva ligados a energia, recuperação e adaptação ao treino.',
    foco: 'Foco: como o seu corpo responde ao treino.',
    itens: ['Coleta de saliva', '11 metabólitos', 'Relatório com a leitura dos metabólitos', 'Orientações de treino e recuperação'],
    ideal: 'Ideal para acompanhar recuperação e carga de treino.',
    botao: 'QUERO A METABOLÔMICA',
  },
  {
    selo: 'Metabolômica', preco: 'R$2.250', titulo: 'Metabolômica BioScan 100',
    frase: 'painel de urina com 100 metabólitos',
    texto: 'Leitura de 100 metabólitos da sua urina: energia, recuperação e adaptação ao treino em detalhe.',
    foco: 'Foco: leitura metabólica ampla.',
    itens: ['Coleta de urina', '100 metabólitos', 'Relatório com a leitura dos metabólitos', 'Orientações de treino e recuperação'],
    ideal: 'Ideal para quem quer a leitura metabólica mais ampla.',
    botao: 'QUERO A METABOLÔMICA',
  },
  {
    selo: 'Reavaliação', preco: '−30%', titulo: 'Reavaliação',
    frase: 'a mesma avaliação, semanas depois, pra medir o que evoluiu',
    texto: 'Refazemos a mesma avaliação depois de um ciclo de treino e comparamos com a anterior, com 30% de desconto sobre a avaliação.',
    foco: 'Exemplo: Reavaliação Performance por R$483.',
    itens: ['Repetição completa do protocolo', 'Comparativo com a avaliação anterior', 'Evolução das métricas', 'Ajuste de zonas e prescrição'],
    ideal: 'Para quem já fez uma avaliação Veltron (6 a 12 semanas depois).',
    botao: 'QUERO MINHA REAVALIAÇÃO',
  },
]

const PRO6M = [
  { plano: 'Bike · Run · Swim Pro 6M (Fitness 11)', de: 'R$3.290', por: 'R$2.390', parcela: '6x R$398,33', desconto: '27%' },
  { plano: 'Tri Pro 6M (Fitness 11)', de: 'R$4.290', por: 'R$3.090', parcela: '6x R$515', desconto: '28%' },
  { plano: 'Pro 6M com BioScan 100 no lugar do Fitness 11', de: 'R$3.690 (Tri: R$4.590)', por: 'R$2.890 (Tri: R$3.590)', parcela: '6x R$481,67 (Tri: 6x R$598,33)', desconto: '22%' },
  { plano: 'Pro 6M Completo (Fitness 11 + BioScan 100)', de: 'R$4.990', por: 'R$3.790', parcela: '6x R$631,67', desconto: '24%' },
  { plano: 'Tri Pro 6M Completo', de: 'R$5.890', por: 'R$4.490', parcela: '6x R$748,33', desconto: '24%' },
]

const GRUPO = [
  ['Bike · Run · Swim Pro 6M', 'R$2.390', 'R$2.151', 'R$2.031,50', 'R$1.912'],
  ['Tri Pro 6M', 'R$3.090', 'R$2.781', 'R$2.626,50', 'R$2.472'],
  ['Pro 6M com BioScan 100', 'R$2.890', 'R$2.601', 'R$2.456,50', 'R$2.312'],
  ['Tri Pro 6M com BioScan 100', 'R$3.590', 'R$3.231', 'R$3.051,50', 'R$2.872'],
  ['Pro 6M Completo', 'R$3.790', 'R$3.411', 'R$3.221,50', 'R$3.032'],
  ['Tri Pro 6M Completo', 'R$4.490', 'R$4.041', 'R$3.816,50', 'R$3.592'],
]

const Check = ({ forte }) => (
  <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: forte ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)' }}>
    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
  </div>
)

function CardAvulsa({ c }) {
  const forte = Boolean(c.destaque)
  return (
    <div className="rounded-3xl p-6 lg:p-8 flex flex-col justify-between gap-6"
      style={forte ? { background: '#0A2463', border: '1px solid rgba(75,123,245,0.4)' } : { background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div>
        <div className="flex items-start justify-between gap-3 mb-6">
          <div className="flex flex-wrap gap-2">
            <span className="font-sans text-xs uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={forte ? { background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' } : { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>{c.selo}</span>
            {c.destaque && (
              <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>{c.destaque}</span>
            )}
          </div>
          <p className="font-sans font-bold text-white whitespace-nowrap" style={{ fontSize: '2rem', lineHeight: 1 }}>{c.preco}</p>
        </div>
        <h3 className="font-sans font-bold text-white mb-3" style={{ fontSize: '1.2rem' }}>{c.titulo}</h3>
        <p className="italic mb-3" style={{ color: '#7BA7E8', fontSize: '0.85rem' }}>{c.frase}</p>
        <p className={`${forte ? 'text-white/70' : 'text-white/50'} text-sm leading-relaxed mb-2`}>{c.texto}</p>
        <p className={`${forte ? 'text-white/40' : 'text-white/30'} text-xs mb-6`}>{c.foco}</p>
        <div className="flex flex-col gap-3">
          {c.itens.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <Check forte={forte} />
              <p className={`${forte ? 'text-white/80' : 'text-white/60'} text-sm`}>{item}</p>
            </div>
          ))}
        </div>
      </div>
      <p className={`${forte ? 'text-white/40' : 'text-white/30'} text-xs`}>{c.ideal}</p>
      <a href="#agendar" onClick={irParaAgendar}
        className="inline-flex items-center justify-center gap-3 hover:opacity-90 transition-opacity w-full"
        style={{ background: forte ? 'white' : '#4B7BF5', borderRadius: 99, padding: '14px 28px', color: forte ? '#0A2463' : 'white', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', textDecoration: 'none', textAlign: 'center' }}>
        {c.botao}
        <ArrowRight size={16} color={forte ? '#0A2463' : 'white'} />
      </a>
    </div>
  )
}

const th = 'font-sans text-xs uppercase tracking-widest text-white/40 font-semibold text-left px-4 py-3 whitespace-nowrap'
const td = 'px-4 py-3 text-sm whitespace-nowrap'

export default function Precos({ ciclismo = false }) {
  return (
    <>
      {/* ─── AVALIAÇÕES ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-5 md:px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <span className="font-sans text-xs text-white/30 uppercase tracking-widest">Avaliações</span>
            <h2 className="font-sans mt-3 leading-tight" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'white' }}>
              Avaliações e{' '}
              <span style={{ color: '#4B7BF5' }}>Ciclo de Evolução.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {AVULSAS.filter((c) => ciclismo || !c.soCiclismo).map((c) => <CardAvulsa key={c.titulo} c={c} />)}
          </div>
          <p className="text-white/40 text-xs mt-8 max-w-[760px]">
            Opção à parte · lactato mínimo: substitui o protocolo de limiar de lactato para atletas que não podem ficar 48 h sem
            treinar antes da avaliação. Vale para todas as modalidades. Consulte o valor.
          </p>
        </div>
      </section>

      {/* ─── EVOLUÇÃO CIENTÍFICA AVANÇADA ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-5 md:px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1000px] mx-auto">
          <div className="mb-12">
            <span className="font-sans text-xs text-white/40 uppercase tracking-widest">Para quem quer ir além</span>
            <h2 className="font-sans mt-3 leading-tight" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'white' }}>
              Evolução Científica{' '}
              <span style={{ color: '#4B7BF5' }}>Avançada.</span>
            </h2>
          </div>

          {/* Performance + BioScan 100 */}
          <div className="rounded-3xl p-6 lg:p-10 mb-6 relative overflow-hidden"
            style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(75,123,245,0.5), transparent)' }} />
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
              <div>
                <span className="font-sans text-xs uppercase tracking-widest px-3 py-1.5 rounded-full inline-block mb-4"
                  style={{ background: 'rgba(75,123,245,0.15)', color: '#7BA7E8', border: '1px solid rgba(75,123,245,0.25)' }}>
                  Movimento + lactato + metabolômica
                </span>
                <h3 className="font-sans font-bold text-white" style={{ fontSize: '1.4rem' }}>Performance + BioScan 100</h3>
                <p className="italic mt-2" style={{ color: '#7BA7E8', fontSize: '0.9rem' }}>o retrato completo: do seu movimento à sua célula</p>
              </div>
              <p className="font-sans font-bold text-white whitespace-nowrap" style={{ fontSize: '2.2rem', lineHeight: 1 }}>R$2.650</p>
            </div>
            <p className="text-white/60 leading-relaxed mb-8" style={{ fontSize: '0.95rem', maxWidth: 700 }}>
              A Avaliação Performance junto com o painel de urina BioScan 100: biomecânica, lactato e metabolômica num retrato só do seu corpo, pra achar o que segura o seu rendimento.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {[
                'Análise biomecânica completa por IA (vídeo)',
                'Limiares de lactato medidos no sangue',
                'Painel de urina com 100 metabólitos',
                'Relatório integrado com zonas e recomendações',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span style={{ color: '#4B7BF5', marginTop: '2px', flexShrink: 0 }}>✦</span>
                  <p className="text-white/60 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
            <a href="#agendar" onClick={irParaAgendar}
              className="inline-flex items-center justify-center gap-3 mt-8 hover:opacity-90 transition-opacity"
              style={{ background: '#4B7BF5', borderRadius: 99, padding: '14px 28px', color: 'white', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', textDecoration: 'none' }}>
              QUERO PERFORMANCE + BIOSCAN
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Veltron Pro 6M — promoção */}
          <div className="rounded-3xl p-6 lg:p-10 relative overflow-hidden"
            style={{ background: '#111111', border: '1px solid rgba(75,123,245,0.4)', boxShadow: '0 0 50px rgba(75,123,245,0.1)' }}>
            <div className="absolute top-0 left-0 right-0" style={{ height: '3px', background: 'linear-gradient(90deg, transparent, #4B7BF5, transparent)' }} />
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
              <div>
                <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full inline-block mb-4"
                  style={{ background: '#4B7BF5', color: 'white' }}>
                  Promoção · Pro 6M
                </span>
                <h3 className="font-sans font-bold text-white" style={{ fontSize: '1.4rem' }}>Veltron Pro 6M</h3>
                <p className="italic mt-2" style={{ color: '#7BA7E8', fontSize: '0.9rem' }}>6 meses de acompanhamento: avaliação inicial completa + 3 reavaliações</p>
              </div>
              <div className="lg:text-right">
                <p className="text-white/40 text-sm line-through">R$3.290</p>
                <p className="font-sans font-bold text-white whitespace-nowrap" style={{ fontSize: '2.2rem', lineHeight: 1.1 }}>R$2.390</p>
                <p className="text-white/60 text-sm mt-1">ou 6x de R$398,33 sem juros</p>
              </div>
            </div>
            <p className="text-white/70 text-sm mb-8">
              Completo (Fitness 11 + BioScan 100): <span className="text-white/40 line-through">R$4.990</span>{' '}
              por <span className="text-white font-semibold">R$3.790</span>
            </p>

            <div className="overflow-x-auto rounded-2xl mb-8" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <tr><th className={th}>Plano</th><th className={th}>De</th><th className={th}>Por</th><th className={th}>6x sem juros</th><th className={th}>Desconto</th></tr>
                </thead>
                <tbody>
                  {PRO6M.map((l) => (
                    <tr key={l.plano} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <td className={`${td} text-white/80`}>{l.plano}</td>
                      <td className={`${td} text-white/40 line-through`}>{l.de}</td>
                      <td className={`${td} text-white font-semibold`}>{l.por}</td>
                      <td className={`${td} text-white/60`}>{l.parcela}</td>
                      <td className={`${td}`} style={{ color: '#7BA7E8' }}>{l.desconto}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <a href="#agendar" onClick={irParaAgendar}
              className="inline-flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
              style={{ background: 'white', borderRadius: 99, padding: '14px 28px', color: '#0A2463', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', textDecoration: 'none' }}>
              QUERO O PRO 6M
              <ArrowRight size={16} color="#0A2463" />
            </a>
            <p className="text-white/30 text-xs mt-4">Triatlo e versão com BioScan 100 também disponíveis. Valores por atleta.</p>
          </div>

          {/* Preço por atleta em grupo */}
          <div className="mt-12">
            <span className="font-sans text-xs text-white/40 uppercase tracking-widest">Treine em grupo</span>
            <h3 className="font-sans font-bold text-white mt-3 mb-2" style={{ fontSize: '1.4rem' }}>Quanto maior o grupo, menor o valor por atleta.</h3>
            <p className="text-white/50 text-sm mb-6">Descontos sobre o preço promocional do Pro 6M, por atleta.</p>
            <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <tr><th className={th}>Plano</th><th className={th}>Individual</th><th className={th}>2 atletas (−10%)</th><th className={th}>3 a 5 (−15%)</th><th className={th}>6 ou mais (−20%)</th></tr>
                </thead>
                <tbody>
                  {GRUPO.map(([plano, ...v]) => (
                    <tr key={plano} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <td className={`${td} text-white/80`}>{plano}</td>
                      {v.map((x, i) => <td key={i} className={`${td} ${i === 3 ? 'text-white font-semibold' : 'text-white/60'}`}>{x}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-white/40 text-xs mt-4">Bônus: de 3 a 5 atletas, cortesia para o técnico; 6 ou mais, relatório consolidado da equipe.</p>
          </div>
        </div>
      </section>
    </>
  )
}

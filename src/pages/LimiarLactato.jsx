import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SegurancaTreino from '../components/SegurancaTreino'
import LimiarParaTodos from '../components/LimiarParaTodos'
import { mediaUrl, supabase } from '../lib/supabase'
import { buildLeadMessage } from '../lib/leadLabels'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function LimiarLactato() {
  const heroRef = useRef(null)
  const [form, setForm] = useState({ nome: '', whatsapp: '', email: '', mensagem: '' })
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.lt-hi', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.2 })
    })
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    // registra o lead em segundo plano (best-effort, nao bloqueia a abertura do WhatsApp)
    supabase.from('leads').insert([{ ...form, pagina: 'limiar-de-lactato', created_at: new Date().toISOString() }])
      .then(({ error }) => { if (error) console.error('Falha ao registrar lead no Supabase:', error) })
    const msg = buildLeadMessage({
      intro: `Sou *${form.nome}* e gostaria de saber mais sobre o teste de Limiar de Lactato de vocês.`,
      linhas: [['Mensagem', form.mensagem]],
      email: form.email,
    })
    window.open(`https://wa.me/5582999652230?text=${encodeURIComponent(msg)}`, '_blank')
    setStatus('success')
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />

      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 w-full">
          <div className="flex flex-col justify-center min-h-[85vh] lg:min-h-screen py-16 lg:py-32" style={{ maxWidth: 720 }}>
            <div className="lt-hi mb-4">
              <span className="font-sans text-xs text-white/40 uppercase tracking-widest border border-white/10 rounded-full px-4 py-1.5">
                Fisiologia do Exercício
              </span>
            </div>
            <h1 className="lt-hi font-sans font-bold text-white leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
              Pare de adivinhar<br />
              <span style={{ color: '#4B7BF5' }}>suas zonas de treino.</span>
            </h1>
            <p className="lt-hi text-white/60 leading-relaxed mb-4" style={{ fontSize: '1.05rem', maxWidth: 560 }}>
              Relógios estimam. Fórmulas generalizam. O seu corpo é único — e as suas zonas de treino deveriam ser únicas também.
            </p>
            <p className="lt-hi text-white/60 leading-relaxed mb-8" style={{ fontSize: '1.05rem', maxWidth: 560 }}>
              O teste de Limiar de Lactato mede diretamente no seu sangue o ponto exato onde seu corpo muda de marcha. Sem estimativa, sem fórmula — dado real.
            </p>
            <a href="#agendar" className="lt-hi inline-flex items-center gap-3 hover:opacity-90 transition-opacity"
              onClick={(e) => { e.preventDefault(); window.lenis?.scrollTo('#agendar') }}
              style={{ background: 'white', borderRadius: 99, padding: '14px 28px', color: '#0A0A0A', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', textDecoration: 'none', width: 'fit-content' }}>
              AGENDE SUA AVALIAÇÃO
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full" style={{ background: '#0A0A0A' }}>
                <ArrowRight size={13} color="white" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── O QUE É (explicação didática) ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#ffffff' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.1fr] gap-8 lg:gap-16 items-center">
          <div>
            <span className="font-sans text-xs text-[#0A2463] uppercase tracking-widest">Entenda o teste</span>
            <h2 className="font-sans mt-3 leading-tight mb-8" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#0A0A0A' }}>
              O que é o<br />
              <span style={{ color: '#0A2463' }}>Limiar de Lactato?</span>
            </h2>
            <p className="text-[#4A4A47] leading-relaxed mb-6" style={{ fontSize: '1.05rem' }}>
              Quando você treina, seu corpo produz lactato como subproduto do esforço. Em intensidades leves, seu corpo consegue eliminar esse lactato sem problema. Mas existe um ponto — um limite — onde o lactato começa a se acumular mais rápido do que seu corpo consegue processar. Esse ponto é o seu Limiar de Lactato.
            </p>
            <p className="text-[#4A4A47] leading-relaxed mb-6" style={{ fontSize: '1.05rem' }}>
              Na prática, é aquele momento em que o exercício começa a "pesar" — as pernas ficam pesadas, a respiração dispara, e você sabe que não vai aguentar muito tempo naquele ritmo. Saber exatamente onde esse ponto acontece muda completamente a forma como você treina.
            </p>
            <p className="text-[#4A4A47] leading-relaxed" style={{ fontSize: '1.05rem' }}>
              O teste identifica dois limiares, o LL1 e o LL2. Esses dois pontos definem as suas cinco zonas de treino, Z1 a Z5, com limites tirados do LL1 e do LL2 medidos em você. O LL2 é individual: a Veltron não usa os pontos fixos de 2 e 4 mmol/L. Não é uma tabela genérica da internet: são os seus números, medidos do seu sangue.
            </p>
          </div>
          <div style={{ border: '1px solid #E5E5E2', borderRadius: '24px', overflow: 'hidden', padding: '16px' }}>
            <img src={mediaUrl('lactato.jpg')} alt="Avaliação de Limiar de Lactato Veltron"
              style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block', borderRadius: '16px' }} />
          </div>
        </div>
        </div>
      </section>

      {/* ─── GRÁFICO DA CURVA DE LACTATO ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-16">
            <span className="font-sans text-xs text-white/30 uppercase tracking-widest">Visualize</span>
            <h2 className="font-sans mt-3 leading-tight" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'white' }}>
              A curva que define{' '}
              <span style={{ color: '#4B7BF5' }}>seu treino.</span>
            </h2>
            <p className="text-white/50 mt-4 leading-relaxed mx-auto" style={{ maxWidth: 560 }}>
              Este é o tipo de gráfico que você recebe no seu laudo. Cada ponto é uma coleta real de sangue — e os dois limiares aparecem com clareza.
            </p>
          </div>

          <div className="rounded-3xl p-4 md:p-8 lg:p-12" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
            <svg viewBox="0 0 700 400" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
              {[80, 140, 200, 260, 320].map((y, i) => (
                <line key={i} x1="80" y1={y} x2="650" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              ))}
              <text x="70" y="325" textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="11" fontFamily="DM Sans, sans-serif">1</text>
              <text x="70" y="265" textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="11" fontFamily="DM Sans, sans-serif">2</text>
              <text x="70" y="205" textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="11" fontFamily="DM Sans, sans-serif">4</text>
              <text x="70" y="145" textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="11" fontFamily="DM Sans, sans-serif">6</text>
              <text x="70" y="85" textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="11" fontFamily="DM Sans, sans-serif">10</text>
              <text x="30" y="200" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="DM Sans, sans-serif" transform="rotate(-90, 30, 200)">Lactato (mmol/L)</text>
              {[
                { x: 120, label: '8' },
                { x: 200, label: '10' },
                { x: 280, label: '12' },
                { x: 360, label: '14' },
                { x: 440, label: '16' },
                { x: 520, label: '18' },
                { x: 600, label: '20' },
              ].map((item, i) => (
                <text key={i} x={item.x} y="365" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="11" fontFamily="DM Sans, sans-serif">{item.label}</text>
              ))}
              <text x="365" y="390" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="DM Sans, sans-serif">Velocidade (km/h)</text>
              {/* reavaliação: a mesma curva, deslocada para a direita */}
              <path
                d="M 160 320 C 200 318, 240 310, 280 305 C 320 298, 360 285, 400 270 C 440 248, 480 210, 520 165 C 560 120, 600 90, 640 65"
                fill="none" stroke="#8EA9EE" strokeWidth="2" strokeLinecap="round" strokeDasharray="7 7" />
              <text x="462" y="140" textAnchor="end" fill="#4B7BF5" fontSize="11" fontFamily="DM Sans, sans-serif">avaliação</text>
              <text x="560" y="160" fill="#8EA9EE" fontSize="11" fontFamily="DM Sans, sans-serif">reavaliação</text>
              <path
                d="M 120 320 C 160 318, 200 310, 240 305 C 280 298, 320 285, 360 270 C 400 248, 440 210, 480 165 C 520 120, 560 90, 600 65"
                fill="none"
                stroke="#4B7BF5"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {[
                { x: 120, y: 320 },
                { x: 200, y: 310 },
                { x: 280, y: 298 },
                { x: 360, y: 270 },
                { x: 440, y: 210 },
                { x: 520, y: 120 },
                { x: 600, y: 65 },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#4B7BF5" />
                  <circle cx={pt.x} cy={pt.y} r="8" fill="none" stroke="#4B7BF5" strokeWidth="1.5" opacity="0.3" />
                </g>
              ))}
              <line x1="280" y1="298" x2="280" y2="314" stroke="#22C55E" strokeWidth="2" strokeDasharray="6 4" />
              <rect x="250" y="314" width="60" height="22" rx="11" fill="#22C55E" fillOpacity="0.15" stroke="#22C55E" strokeWidth="1" />
              <text x="280" y="329" textAnchor="middle" fill="#22C55E" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">LL1</text>
              <line x1="440" y1="210" x2="440" y2="314" stroke="#EF4444" strokeWidth="2" strokeDasharray="6 4" />
              <rect x="410" y="314" width="60" height="22" rx="11" fill="#EF4444" fillOpacity="0.15" stroke="#EF4444" strokeWidth="1" />
              <text x="440" y="329" textAnchor="middle" fill="#EF4444" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">LL2</text>
              <text x="200" y="55" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="DM Sans, sans-serif">ABAIXO DO LL1</text>
              <text x="360" y="55" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="10" fontFamily="DM Sans, sans-serif">ENTRE LL1 E LL2</text>
              <text x="540" y="55" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="DM Sans, sans-serif">ACIMA DO LL2</text>
              <rect x="80" y="60" width="200" height="280" fill="#22C55E" fillOpacity="0.02" />
              <rect x="280" y="60" width="160" height="280" fill="#EAB308" fillOpacity="0.02" />
              <rect x="440" y="60" width="210" height="280" fill="#EF4444" fillOpacity="0.02" />
            </svg>
          </div>

        </div>
      </section>

      {/* ─── OS DOIS LIMIARES (LL1 para quem não é atleta) ─── */}
      <LimiarParaTodos />

      {/* ─── AS TRÊS ZONAS ─── */}
      <section className="pb-16 lg:pb-24 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1180px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { cor: '#22C55E', borda: 'rgba(34,197,94,0.2)', titulo: 'Abaixo do LL1: base e recuperação', texto: 'O lactato fica próximo do repouso e o esforço se sustenta por horas. É onde se constrói a resistência e se recupera dos treinos fortes. É a base que permite suportar a alta intensidade.' },
              { cor: '#EAB308', borda: 'rgba(234,179,8,0.2)', titulo: 'Entre LL1 e LL2: desenvolvimento', texto: 'O lactato sobe, mas o corpo ainda consegue equilibrar produção e remoção. Melhora o ritmo sustentado de prova. O cansaço é maior do que parece: em excesso, atrapalha a recuperação sem dar o estímulo da alta intensidade.' },
              { cor: '#EF4444', borda: 'rgba(239,68,68,0.2)', titulo: 'Acima do LL2: alta intensidade, controle fino', texto: 'O lactato acumula e o tempo de esforço é limitado. É um dos estímulos mais fortes para deslocar a curva para a direita, ou seja, ir mais rápido com o mesmo lactato. É também a zona de maior risco: dose demais ou recuperação de menos leva a desequilíbrio, queda de desempenho, lesão e overtraining. Por isso, a dose precisa ser medida.' },
            ].map((zona) => (
              <div key={zona.titulo} className="rounded-2xl p-5" style={{ background: '#111111', border: `1px solid ${zona.borda}` }}>
                <p className="font-sans font-bold text-base mb-2" style={{ color: zona.cor }}>{zona.titulo}</p>
                <p className="text-white/60 text-sm leading-relaxed">{zona.texto}</p>
              </div>
            ))}
          </div>

          {/* Alta intensidade: dose */}
          <div className="rounded-3xl p-6 lg:p-10 mt-6" style={{ background: '#111111', border: '1px solid rgba(239,68,68,0.25)' }}>
            <h3 className="font-sans font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.9rem)' }}>
              Alta intensidade: o maior estímulo pede o controle mais fino
            </h3>
            <p className="text-white/60 leading-relaxed mb-6">
              Para evoluir, o corpo precisa de sobrecarga e de tempo para se recuperar dela. Acima do LL2, a margem entre as duas coisas é estreita.
            </p>
            <ul className="flex flex-col gap-3 mb-6">
              {[
                ['Dose certa:', 'a curva se desloca para a direita e o ritmo que era difícil fica sustentável.'],
                ['Dose a mais:', 'o cansaço se acumula, o desempenho cai e o risco de lesão e overtraining aumenta.'],
                ['Dose a menos:', 'falta estímulo e a curva tende a ficar parada.'],
              ].map(([dose, efeito]) => (
                <li key={dose} className="text-white/60 leading-relaxed">
                  <span className="font-bold text-white">{dose}</span> {efeito}
                </li>
              ))}
            </ul>
            <p className="text-white/60 leading-relaxed">
              O teste mostra onde essa zona começa em você. A reavaliação mostra se a curva andou e atualiza as zonas.
            </p>
          </div>
        </div>
      </section>

      {/* ─── POR QUE NÃO CONFIAR NO RELÓGIO ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <span className="font-sans text-xs text-white/30 uppercase tracking-widest">Por que fazer o teste</span>
            <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-5xl text-white tracking-tight mt-3">
              Seu relógio{' '}
              <span className="font-bold" style={{ color: '#4B7BF5' }}>não sabe disso.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                titulo: 'Relógios estimam por fórmula',
                desc: 'Garmin, Apple Watch e Polar usam fórmulas genéricas baseadas em idade e frequência cardíaca máxima. Isso funciona para a média — mas você não é a média. Dois atletas da mesma idade podem ter limiares completamente diferentes.',
              },
              {
                titulo: 'FC varia todo dia',
                desc: 'Sua frequência cardíaca muda com sono, estresse, hidratação, temperatura e cafeína. Um treino na "zona 2" do relógio pode ser zona 3 real num dia ruim. O lactato não mente — ele reflete o que está acontecendo dentro do músculo.',
              },
              {
                titulo: 'Treinar errado custa caro',
                desc: 'Treinar sem saber onde está o seu limiar desperdiça meses de evolução: ou você fica abaixo do que poderia, ou passa dele sem perceber. Saber o número exato muda tudo.',
              },
            ].map((item, i) => (
              <div key={i} className="rounded-3xl p-6 lg:p-8" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
                <h3 className="font-sans font-bold text-white mb-3" style={{ fontSize: '1.2rem' }}>{item.titulo}</h3>
                <p className="text-white/50 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <SegurancaTreino />
        </div>
      </section>

      {/* ─── COMO FUNCIONA ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-20">
            <span className="font-sans text-xs text-white/30 uppercase tracking-widest">Como funciona</span>
            <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-5xl text-white tracking-tight mt-3">
              O que você vai fazer.{' '}
              <span className="font-bold" style={{ color: '#4B7BF5' }}>Passo a passo.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-0">
            {[
              {
                num: '01',
                titulo: 'Agende sua avaliação',
                desc: 'Você agenda pelo formulário ou WhatsApp, e a nossa equipe combina com você o local e o formato do teste. Dura cerca de 40 minutos: use roupa de treino e tênis. Venha descansado e hidratado, sem treino intenso nas últimas 48 horas. Não pode parar de treinar? Fazemos a opção do lactato mínimo, que não depende da reserva de glicogênio.',
              },
              {
                num: '02',
                titulo: 'Protocolo incremental',
                desc: 'Você começa em uma intensidade bem leve e a cada 3 minutos aumentamos um pouco o ritmo. A cada estágio, fazemos uma coleta de microamostra de sangue capilar da polpa digital (ponta do dedo) ou do lóbulo auricular (lóbulo da orelha), inócua ao avaliado. Continuamos até o ponto onde o lactato dispara.',
              },
              {
                num: '03',
                titulo: 'Receba seu laudo',
                desc: 'Em até 48 horas você recebe o laudo completo: seus valores de LL1 e LL2, a frequência cardíaca e velocidade (ou potência) correspondente a cada limiar, e suas zonas de treino individualizadas com recomendações práticas de prescrição.',
              },
            ].map((item, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-6 lg:gap-16 py-10 lg:py-12"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex items-start gap-4 lg:flex-col lg:gap-2">
                  <span className="font-sans font-bold text-white/10" style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', lineHeight: 1 }}>{item.num}</span>
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="font-sans font-bold text-white mb-3" style={{ fontSize: '1.4rem' }}>{item.titulo}</h3>
                  <p className="text-white/50 leading-relaxed" style={{ fontSize: '1rem', maxWidth: 600 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── O QUE VOCÊ RECEBE ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <span className="font-sans text-xs text-white/30 uppercase tracking-widest">Seu laudo</span>
            <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-5xl text-white tracking-tight mt-3">
              O que vem no{' '}
              <span className="font-bold" style={{ color: '#4B7BF5' }}>resultado.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { titulo: 'LL1 e LL2 exatos', desc: 'Os dois limiares medidos diretamente do seu sangue, com a concentração de lactato em cada estágio do teste.' },
              { titulo: 'FC de cada limiar', desc: 'A frequência cardíaca correspondente ao seu LL1 e LL2 — agora seu relógio vai mostrar zonas que fazem sentido.' },
              { titulo: 'Velocidade ou Potência', desc: 'O pace (min/km) ou watts exatos de cada limiar. É o número que define seu treino intervalado e seu ritmo de prova.' },
              { titulo: 'Zonas de treino Z1 a Z5', desc: 'Suas cinco zonas individualizadas. Não é uma tabela genérica: os limites de cada zona são tirados do LL1 e do LL2 medidos em você.' },
              { titulo: 'Curva de lactato completa', desc: 'O gráfico mostrando como seu lactato subiu a cada estágio. Você vê exatamente onde seu corpo mudou de marcha.' },
              { titulo: 'Recomendações de treino', desc: 'Orientações práticas de como usar as zonas na sua planilha: o que treinar em cada zona, por quanto tempo e, quando há biomecânica, quais ajustes de técnica priorizar.' },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl p-6" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center mb-4"
                  style={{ background: 'rgba(75,123,245,0.15)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4B7BF5" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-sans font-bold text-white mb-2" style={{ fontSize: '1.05rem' }}>{item.titulo}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
            <div className="rounded-2xl p-6 lg:p-8 sm:col-span-2 lg:col-span-3" style={{ background: '#111111', border: '1px solid rgba(75,123,245,0.4)' }}>
              <h3 className="font-sans font-bold text-white mb-3" style={{ fontSize: '1.2rem' }}>Biomecânica + lactato: as duas leituras no mesmo laudo</h3>
              <p className="text-white/60 leading-relaxed mb-3">
                A curva de lactato mostra em que ritmo o esforço começa a pesar. Filmada durante o mesmo teste, a biomecânica computacional mostra o que acontece com o seu movimento nesse ritmo: passada, postura, ângulos e simetria. Lidas juntas, ajudam a entender se o que limita você é o condicionamento, a técnica ou os dois, e o que priorizar no treino.
              </p>
              <p className="italic text-sm" style={{ color: '#7BA7E8' }}>Disponível na avaliação com vídeo durante o teste de limiar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FORMULÁRIO ─── */}
      <section id="agendar" className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[600px] mx-auto">
          <span className="font-sans text-xs text-white/30 uppercase tracking-widest">Agende sua avaliação</span>
          <h2 className="font-sans mt-3 mb-3 leading-tight" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'white' }}>
            Comece agora.
          </h2>
          <p className="text-white/50 mb-3 leading-relaxed">
            Quer saber mais sobre essa tecnologia? Fale com a gente.
          </p>

          {status === 'success' ? (
            <div className="rounded-3xl p-10 text-center" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="font-sans font-bold text-white text-xl mb-2">Recebemos sua mensagem!</p>
              <p className="text-white/50 text-sm">Entraremos em contato em breve para agendar sua avaliação.</p>
              <p className="text-white/50 text-sm">Você será redirecionado para o WhatsApp. Se não abrir automaticamente, <a href="https://wa.me/5582999652230" target="_blank" style={{ color: '#4B7BF5', textDecoration: 'underline' }}>clique aqui</a>.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {[
                { key: 'nome', label: 'Nome completo', type: 'text', placeholder: 'Seu nome' },
                { key: 'whatsapp', label: 'WhatsApp', type: 'tel', placeholder: '(82) 99999-9999' },
                { key: 'email', label: 'E-mail', type: 'email', placeholder: 'seu@email.com' },
              ].map((field) => (
                <div key={field.key} className="flex flex-col gap-2">
                  <label className="font-sans font-semibold text-sm text-white">{field.label}</label>
                  <input type={field.type} placeholder={field.placeholder} value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: '0.95rem', outline: 'none', fontFamily: 'DM Sans, sans-serif', color: 'white', background: 'rgba(255,255,255,0.05)' }} />
                </div>
              ))}
              <div className="flex flex-col gap-2">
                <label className="font-sans font-semibold text-sm text-white">Mensagem (opcional)</label>
                <textarea placeholder="Conte um pouco sobre o que você procura..." value={form.mensagem}
                  onChange={(e) => setForm({ ...form, mensagem: e.target.value })} rows={3}
                  style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: '0.95rem', outline: 'none', fontFamily: 'DM Sans, sans-serif', color: 'white', background: 'rgba(255,255,255,0.05)', resize: 'none' }} />
              </div>
              <button onClick={handleSubmit} disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-3 hover:opacity-90 transition-opacity mt-2"
                style={{ background: '#0A2463', borderRadius: 99, padding: '16px 32px', color: 'white', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', border: 'none', cursor: 'pointer', width: '100%' }}>
                {status === 'loading' ? 'ENVIANDO...' : 'FALE CONOSCO'}
                {status !== 'loading' && <ArrowRight size={16} color="white" />}
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

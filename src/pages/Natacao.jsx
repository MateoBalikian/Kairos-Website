import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LaudoExemplo from '../components/LaudoExemplo'
import EntendaCiencia from '../components/EntendaCiencia'
import Precos from '../components/Precos'
import { mediaUrl, supabase } from '../lib/supabase'
import { planoLabels, planosDoFormulario, objetivoLabels, buildLeadMessage, introEsporte } from '../lib/leadLabels'

gsap.registerPlugin(ScrollTrigger)

const diferenciais = [
  {
    tag: 'BIOMECÂNICA',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
    titulo: 'Biomecânica computacional na natação',
    desc: 'Nossa IA identifica 33 pontos do corpo no vídeo, sem marcadores no corpo. Oscilação, alinhamento e assimetria de braçada — mapeados frame a frame, com base em vídeo de baixo custo validado (Sousa et al., Sports Biomechanics, 2025).',
    cor: '#4B7BF5',
    cta: 'Envie seu vídeo',
    link: '/pose-estimation',
  },
  {
    tag: 'FISIOLOGIA',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" /><path d="M8 12h8M12 8v8" />
      </svg>
    ),
    titulo: 'Fisiologia · limiar de lactato',
    desc: 'Identificamos o seu LL1 e o seu LL2 com microamostra de sangue capilar da polpa digital (ponta do dedo) ou do lóbulo auricular (lóbulo da orelha), inócua ao avaliado, a cada estágio. Daí saem as suas cinco zonas de treino, Z1 a Z5: baseadas em biologia, não em estimativa. Antes do teste, 48 h sem treino intenso; quem não pode parar faz a opção do lactato mínimo.',
    cor: '#4B7BF5',
    cta: 'Agende sua análise',
    link: '/limiar-de-lactato',
  },
  {
    tag: 'METABOLÔMICA',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18" />
      </svg>
    ),
    titulo: 'Metabolômica',
    desc: '11 metabólitos na saliva (Fitness 11) ou 100 na urina (BioScan 100), lidos em cinco domínios com nota de 0 a 10: metabólitos de recuperação, inflamação e estresse oxidativo que ajudam a ajustar a carga (Salgueiro et al., Metabolomics, 2025).',
    cor: '#4B7BF5',
    cta: 'Agende sua análise',
    link: '/metabolomica',
  },
  {
    tag: 'INTELIGÊNCIA ARTIFICIAL',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z" /><path d="M12 6v6l4 2" />
      </svg>
    ),
    titulo: 'Veltron Engine AI',
    desc: 'Quando o painel de metabolômica é contratado junto com a Fisiologia · limiar de lactato e a Biomecânica computacional, a nossa IA converge as três leituras num laudo só. Sem o painel, cada leitura vem separada.',
    cor: '#4B7BF5',
    cta: 'Conheça a tecnologia',
    link: '#contato',
  },
]

const metricas = [
  { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>), titulo: 'Frequência de Ciclos (FC)', desc: 'Ciclos completos por minuto. O dado real que substitui a cadência genérica de braçada.' },
  { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>), titulo: 'Índice SWOLF', desc: 'Tempo + número de braçadas por comprimento. Quanto menor o número, maior a eficiência.' },
  { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>), titulo: 'Alinhamento Axial', desc: 'Posição do eixo corporal na fase de deslize. Base da hidrodinâmica e da estabilidade no water.' },
  { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>), titulo: 'Antebraço Vertical Precoce (EVF)', desc: 'Angulação do antebraço após o catch. O principal indicador de eficiência propulsiva da braçada.' },
  { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>), titulo: 'Zonas de treino Z1 a Z5', desc: 'Cinco zonas, com limites tirados do LL1 e do LL2 medidos em você, pela cinética do lactato.' },
]



export default function Natacao() {
  const heroRef = useRef(null)
  const difRef = useRef(null)
  const btnRef = useRef(null)
  const [form, setForm] = useState({ nome: '', whatsapp: '', email: '', modalidades: ['Natação'], plano: '', objetivo: '', mensagem: '' })
  const [status, setStatus] = useState('idle')

  const smoothScrollTo = (id) => {
    const target = document.getElementById(id)
    if (!target) return
    if (window.lenis) {
      window.lenis.scrollTo(target, { duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hi'),
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'power3.out', delay: 0.3 }
      )
      gsap.fromTo('.dif-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: difRef.current, start: 'top 78%' }
        }
      )
      gsap.fromTo('.metrica-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: '#metricas', start: 'top 78%' }
        }
      )
    })

    const btn = btnRef.current
    if (btn) {
      const mv = (e) => {
        const r = btn.getBoundingClientRect()
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.4, ease: 'power2.out' })
      }
      const ml = () => gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: 'power2.out' })
      btn.addEventListener('mousemove', mv)
      btn.addEventListener('mouseleave', ml)
      return () => { ctx.revert(); btn.removeEventListener('mousemove', mv); btn.removeEventListener('mouseleave', ml) }
    }
    return () => ctx.revert()
  }, [])

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#0A0A0A]">
      <Navbar />

      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-screen min-h-[100dvh] flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #0d1a2e 50%, #0A0A0A 100%)' }}>

        {/* Decoração de fundo */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-48 lg:w-96 h-48 lg:h-96 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #4B7BF5 0%, transparent 70%)' }} />
          <div className="absolute bottom-1/4 left-1/3 w-32 lg:w-64 h-32 lg:h-64 rounded-full opacity-8"
            style={{ background: 'radial-gradient(circle, #7BA7E8 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 py-32 lg:py-0">
          <div className="max-w-[680px]">

            <div className="hi flex items-center gap-3 mb-8">
              <Link to="/" className="inline-flex items-center gap-2 font-mono text-sm text-white/50 hover:text-white transition-colors">
                <ArrowLeft size={14} /> Veltron
              </Link>
              <span className="text-white/20">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(75,123,245,0.15)', border: '1px solid rgba(75,123,245,0.3)', color: '#4B7BF5' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#4B7BF5] animate-pulse" />
                Natação · Avaliação Científica
              </span>
            </div>

            <h1 className="hi font-sans font-bold text-white"
              style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)', lineHeight: 1.02 }}>
              Você nada mais.{' '}
              <span style={{ color: '#4B7BF5' }}>Mas o cronômetro não anda?</span>
            </h1>

            <p className="hi mt-6 text-white/60 leading-relaxed"
              style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', maxWidth: 520 }}>
              Analisamos a sua braçada quadro a quadro e medimos onde você desperdiça energia na água — pra cada metro render mais.
            </p>

            <div className="hi flex flex-wrap gap-2 mt-6">
              {['Avaliação presencial', 'Todos os estilos', 'Relatório em PDF', 'Ciência de elite'].map(t => (
                <span key={t} className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/50 border border-white/12 rounded-full px-3 py-1.5"
                  style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <span className="text-[#4B7BF5]">✓</span> {t}
                </span>
              ))}
            </div>

            <div className="hi flex flex-wrap items-center gap-4 mt-10">
              <button
                onClick={() => smoothScrollTo('agendar')}
                className="inline-flex items-center gap-3 hover:opacity-90 transition-opacity cursor-pointer border-none"
                style={{
                  background: 'white', borderRadius: 99, padding: '14px 28px',
                  color: '#0A0A0A', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '1.5px',
                }}>
                QUERO MINHA ANÁLISE
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full" style={{ background: '#0A0A0A' }}>
                  <ArrowRight size={13} color="white" />
                </span>
              </button>
              <button
                onClick={() => smoothScrollTo('laudo')}
                className="inline-flex items-center gap-2 font-sans text-sm text-white/50 hover:text-white transition-colors cursor-pointer border-none bg-transparent"
              >
                Ver exemplo de laudo →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SEÇÃO BRANCA — DIFERENCIAIS ─── */}
      <section ref={difRef} style={{ background: '#ffffff' }}>
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-16 lg:py-24 xl:py-32">

          <div className="max-w-2xl mb-16">
            <span className="font-mono text-xs text-[#0A2463] uppercase tracking-widest">
              Por que a Veltron
            </span>
            <h2 className="font-sans mt-3 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 800, color: '#0A0A0A' }}>
              A Tríade da Excelência Veltron.
            </h2>
            <p className="mt-4 text-[#4A4A47] leading-relaxed" style={{ fontSize: '1.05rem' }}>
              Biomecânica computacional, Fisiologia · limiar de lactato e Metabolômica — três leituras que convergem num único laudo quando o painel metabolômico entra no pacote.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {diferenciais.map((d, i) => (
              <div key={i} className="dif-card rounded-3xl p-6 lg:p-8 flex flex-col gap-5 group hover:-translate-y-1 transition-transform duration-300"
                style={{ background: '#F8F8F6', border: '1px solid #E5E5E2' }}>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${d.cor}12`, color: d.cor }}>
                    {d.icon}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full"
                    style={{ background: d.cor, border: `1px solid ${d.cor}`, color: 'white' }}>
                    {d.tag}
                  </span>
                </div>
                <div>
                  <h3 className="font-sans font-bold text-xl mb-2" style={{ color: '#0A0A0A' }}>
                    {d.titulo}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#4A4A47' }}>
                    {d.desc}
                  </p>
                </div>
                <a href={d.link}
                  className="inline-flex items-center gap-2 mt-auto pt-4 group/cta"
                  style={{
                    color: '#0A2463',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    letterSpacing: '0.3px',
                  }}>
                  {d.cta}
                  <span className="inline-block transition-transform duration-200 group-hover/cta:translate-x-1">→</span>
                </a>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl px-8 py-6 flex flex-col lg:flex-row items-center justify-between gap-4"
            style={{ background: '#0A2463' }}>
            <p className="font-sans font-bold text-xl lg:text-2xl text-white text-center lg:text-left">
              "Identificamos o exato Limiar de Lactato onde a{' '}
              <span style={{ color: '#7BA7E8' }}>Eficiência Mecânica do seu nadador colapsa."</span>
            </p>
            <button
              onClick={() => smoothScrollTo('agendar')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#0A2463] bg-white whitespace-nowrap hover:opacity-90 transition-opacity flex-shrink-0 border-none cursor-pointer">
              Quero minha análise
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ─── VELTRON ENGINE AI ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

            {/* Texto */}
            <div>
              <span className="text-xs text-white/30 uppercase tracking-widest">O grande diferencial</span>
              <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-4xl text-white tracking-tight mt-3 mb-5">
                Veltron Engine AI —{' '}
                <span className="font-bold" style={{ color: '#4B7BF5' }}>onde os 3 se tornam 1.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed mb-8">
                A convergência acontece quando o painel de metabolômica é contratado junto com a Fisiologia · limiar de lactato e a Biomecânica computacional (Performance + Fitness 11, Performance + BioScan 100, os dois painéis ou o Pro 6M). Aí o laudo junta as três leituras em zonas de treino reais, ajustes de posição e técnica, e recuperação e carga. Sem o painel, cada leitura vem separada.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { titulo: 'Converge os 3 pilares', desc: 'Biomecânica computacional + Fisiologia · limiar de lactato + Metabolômica lidas em conjunto, quando o painel entra no pacote.' },
                  { titulo: 'Interpreta padrões', desc: 'Identifica correlações invisíveis à análise humana isolada de cada dado.' },
                  { titulo: 'Gera o diagnóstico', desc: 'Aponta o ponto exato onde a técnica colapsa e o que fazer para mudar isso.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(75,123,245,0.15)' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4B7BF5" strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-sans font-bold text-sm text-white mb-1">{item.titulo}</p>
                      <p className="text-sm text-white/45 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Diagrama */}
            <div className="rounded-3xl p-6 lg:p-8 flex flex-col gap-6"
              style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex flex-col gap-3">
                {[
                  { tag: 'Biomecânica', titulo: 'Biomecânica computacional', cor: '#4B7BF5' },
                  { tag: 'Fisiologia', titulo: 'Fisiologia · limiar de lactato', cor: '#4B7BF5' },
                  { tag: 'Metabolômica', titulo: 'Metabolômica', cor: '#4B7BF5' },
                ].map((item, i) => (
                  <>
                    <div key={i} className="flex items-center gap-4 rounded-2xl px-5 py-4"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.cor }} />
                      <div className="flex-1">
                        <p className="text-xs text-white/35 mb-0.5">{item.tag}</p>
                        <p className="text-sm font-semibold text-white">{item.titulo}</p>
                      </div>
                    </div>
                    {i < 2 && (
                      <div className="flex justify-center py-1">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(75,123,245,0.4)" strokeWidth="2" strokeLinecap="round">
                          <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
                        </svg>
                      </div>
                    )}
                  </>
                ))}
              </div>

              <div className="flex items-center gap-3 px-2">
                <div className="flex-1 h-px" style={{ background: 'rgba(75,123,245,0.3)' }} />
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4B7BF5" strokeWidth="2" strokeLinecap="round">
                  <polyline points="12 5 12 19M5 12l7 7 7-7" />
                </svg>
                <div className="flex-1 h-px" style={{ background: 'rgba(75,123,245,0.3)' }} />
              </div>

              <div className="rounded-2xl px-5 py-5 flex items-center gap-4"
                style={{ background: '#4B7BF5' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/70 mb-0.5">Inteligência Artificial</p>
                  <p className="font-bold text-white text-base">Veltron Engine AI</p>
                </div>
                <div className="ml-auto">
                  <p className="text-xs text-white/60 text-right">Convergência</p>
                  <p className="text-sm font-bold text-white text-right">com o painel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── IA EM AÇÃO ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0d0d0d' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="font-mono text-xs text-white/30 uppercase tracking-widest">IA em ação</span>
              <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-4xl text-white tracking-tight mt-3 mb-5">
                Rastreamento Dinâmico de{' '}
                <span className="font-bold" style={{ color: '#4B7BF5' }}>Esqueleto em ação</span>
              </h2>
              <p className="text-white/55 text-base leading-relaxed mb-6">
                A IA Veltron reconstrói o gesto técnico através da Biomecânica computacional, com 33 pontos do corpo. Monitoramos a Neutralidade Postural Axial e a resiliência mecânica em tempo real, sem necessidade de marcadores físicos.
              </p>
              <ul className="space-y-3">
                {[
                  'Neutralidade Postural Axial — alinhamento durante o ciclo',
                  'Angularidade de EVF — antebraço vertical precoce',
                  'Cruzamento de Linha Média — desvio lateral da tração',
                  'Ponto de ruptura técnica nos Domínios Severos',
                ].map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/65">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ background: '#4B7BF5' }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: '16/9', background: '#0A0A0A' }}>
              <video autoPlay muted loop playsInline className="w-full h-full object-cover"
                src={mediaUrl('veltronswim.mp4')} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── O QUE ESTÁ INCLUÍDO ─── */}
      <section id="metricas" className="py-16 lg:py-24 xl:py-32 px-6 bg-[#0A0A0A]">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-14">
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest">O que está incluído</span>
            <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-4xl text-white tracking-tight mt-3">
              Indicadores Técnicos{' '}
              <span className="font-bold" style={{ color: '#4B7BF5' }}>e Biomecânicos</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {metricas.map((m, i) => (
              <div key={i} className="metrica-card rounded-3xl p-4 sm:p-5 lg:p-7"
                style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mb-4" style={{ background: 'rgba(75,123,245,0.1)', color: '#4B7BF5' }}>
                  {m.icon}
                </div>
                <h3 className="font-sans font-bold text-white text-lg mb-2">{m.titulo}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ENTENDA A CIÊNCIA (glossário sem jargão) ─── */}
      <EntendaCiencia esporte="natacao" />

      {/* ─── O QUE VOCÊ RECEBE — LAUDO ─── */}
      <LaudoExemplo esporte="natacao" />

      {/* ─── AVALIAÇÕES E PROGRAMAS (preços: components/Precos.jsx) ─── */}
      <Precos />

      {/* ─── CTA ─── */}
      <section id="agendar" className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0d0d0d' }}>
        <div className="max-w-[560px] mx-auto text-center">
          <span className="font-mono text-xs text-white/30 uppercase tracking-widest">Próximo passo</span>
          <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-4xl text-white tracking-tight mt-3 mb-4">
            A medalha é uma{' '}
            <span className="font-bold" style={{ color: '#4B7BF5' }}>consequência dos dados.</span>
          </h2>
          <p className="text-white/45 text-sm leading-relaxed mb-10">
            Implemente a análise Veltron e substitua a percepção subjetiva pela certeza biomecânica e metabólica.
          </p>
          {status === 'success' ? (
            <div className="rounded-3xl p-6 lg:p-8 text-left" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="text-center py-12">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(75,123,245,0.15)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4B7BF5" strokeWidth="2" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-sans font-bold text-xl text-white mb-2">Mensagem enviada!</h3>
                <p className="text-sm text-white/50">Nossa equipe entrará em contato em breve.</p>
                <p className="text-white/50 text-sm mt-2">Você será redirecionado para o WhatsApp. Se não abrir automaticamente, <a href="https://wa.me/5582999652230" target="_blank" style={{ color: '#4B7BF5', textDecoration: 'underline' }}>clique aqui</a>.</p>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl p-6 lg:p-8 text-left"
              style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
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
                  <label className="font-sans font-semibold text-sm text-white">Quais modalidades você treina?</label>
                  <div className="flex flex-wrap gap-2">
                    {['Corrida', 'Ciclismo', 'Natação', 'Triathlon'].map((m) => {
                      const active = form.modalidades.includes(m)
                      return (
                        <button type="button" key={m}
                          onClick={() => setForm((f) => ({ ...f, modalidades: f.modalidades.includes(m) ? f.modalidades.filter((x) => x !== m) : [...f.modalidades, m] }))}
                          className="font-sans text-sm rounded-full px-4 py-2 transition-all"
                          style={{ background: active ? '#4B7BF5' : 'rgba(255,255,255,0.05)', color: active ? 'white' : 'rgba(255,255,255,0.6)', border: active ? '1px solid #4B7BF5' : '1px solid rgba(255,255,255,0.12)', cursor: 'pointer' }}>
                          {m}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-semibold text-sm text-white">Plano de interesse</label>
                  <select value={form.plano} onChange={(e) => setForm({ ...form, plano: e.target.value })}
                    style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: '0.95rem', outline: 'none', fontFamily: 'DM Sans, sans-serif', color: 'white', background: '#1a1a1a', colorScheme: 'dark' }}>
                    <option value="" style={{ background: '#1a1a1a', color: 'white' }}>Selecione</option>
                    {planosDoFormulario.map((k) => (
                      <option key={k} value={k} style={{ background: '#1a1a1a', color: 'white' }}>{planoLabels[k]}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-semibold text-sm text-white">Qual seu objetivo?</label>
                  <select value={form.objetivo} onChange={(e) => setForm({ ...form, objetivo: e.target.value })}
                    style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: '0.95rem', outline: 'none', fontFamily: 'DM Sans, sans-serif', color: 'white', background: '#1a1a1a', colorScheme: 'dark' }}>
                    <option value="" style={{ background: '#1a1a1a', color: 'white' }}>Selecione</option>
                    <option value="melhorar-performance" style={{ background: '#1a1a1a', color: 'white' }}>Melhorar performance</option>
                    <option value="prevenir-lesao" style={{ background: '#1a1a1a', color: 'white' }}>Prevenir lesão</option>
                    <option value="acompanhar-evolucao" style={{ background: '#1a1a1a', color: 'white' }}>Acompanhar evolução</option>
                    <option value="outro" style={{ background: '#1a1a1a', color: 'white' }}>Outro</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans font-semibold text-sm text-white">Mensagem (opcional)</label>
                  <textarea placeholder="Algo mais que queira nos dizer..." value={form.mensagem}
                    onChange={(e) => setForm({ ...form, mensagem: e.target.value })} rows={3}
                    style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: '0.95rem', outline: 'none', fontFamily: 'DM Sans, sans-serif', color: 'white', background: 'rgba(255,255,255,0.05)', resize: 'none' }} />
                </div>
                <div className="pt-2 flex justify-center">
                  <button ref={btnRef}
                    onClick={() => {
                      // registra o lead em segundo plano (best-effort, nao bloqueia a abertura do WhatsApp)
                      const { modalidades, ...rest } = form
                      supabase.from('leads').insert([{ ...rest, esporte: modalidades.join(', '), pagina: 'natacao', created_at: new Date().toISOString() }])
                        .then(({ error }) => { if (error) console.error('Falha ao registrar lead no Supabase:', error) })
                      const msg = buildLeadMessage({
                        intro: `Sou *${form.nome}* e quero uma avaliação científica${introEsporte(form.modalidades)} para entender melhor meu desempenho e evoluir com segurança.`,
                        linhas: [
                          ['Modalidades', modalidades.join(', ')],
                          ['Avaliação', planoLabels[form.plano]],
                          ['Objetivo', objetivoLabels[form.objetivo]],
                          ['Contexto', form.mensagem],
                        ],
                        email: form.email,
                      })
                      window.open(`https://wa.me/5582999652230?text=${encodeURIComponent(msg)}`, '_blank')
                      setStatus('success')
                    }}
                    disabled={status === 'loading'}
                    className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white rounded-full cursor-pointer"
                    style={{ background: 'linear-gradient(135deg, #4B7BF5, #0A2463)', boxShadow: '0 8px 32px rgba(75,123,245,0.25)', opacity: status === 'loading' ? 0.7 : 1 }}>
                    {status === 'loading' ? 'Enviando...' : <>Quero minha análise <ChevronRight size={16} /></>}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Philosophy from '../components/Philosophy'
import Waitlist from '../components/Waitlist'
import Footer from '../components/Footer'
import LaudoExemplo from '../components/LaudoExemplo'
import EntendaCiencia from '../components/EntendaCiencia'
import BaseCientifica from '../components/BaseCientifica'
import { mediaUrl } from '../lib/supabase'

gsap.registerPlugin(ScrollTrigger)

const modalidades = [
  {
    slug: 'corrida',
    label: 'Corrida',
    tag: 'Sport Tech',
    desc: 'Biomecânica computacional + Fisiologia · limiar de lactato + Metabolômica para corredores de rua e atletas de pista.',
    img: mediaUrl('herocorrida.mp4'),
    isVideo: true,
    color: '#22d3ee',
  },
  {
    slug: 'ciclismo',
    label: 'Ciclismo',
    tag: 'Sport Tech',
    desc: 'Bike fit biomecânico + Fisiologia · limiar de lactato + Metabolômica.',
    img: mediaUrl('henrique.mp4'),
    isVideo: true,
    color: '#7BA7E8',
  },
  {
    slug: 'natacao',
    label: 'Natação',
    tag: 'Sport Tech',
    desc: 'Análise de braçada por Biomecânica computacional + Metabolômica.',
    img: mediaUrl('nado_web.mp4'),
    isVideo: true,
    color: '#4B7BF5',
  },
]

const diferenciais = [
  {
    tag: 'Limiar de Lactato',
    titulo: 'O ponto de ruptura técnica',
    desc: 'O ritmo exato em que sua eficiência despenca e o corpo começa a trabalhar contra você. Medimos no seu sangue, estágio a estágio — não estimamos por fórmula. É o que define as suas cinco zonas de treino, Z1 a Z5, com limites tirados do LL1 e do LL2 medidos em você.',
    cor: '#4B7BF5',
    cta: 'Entenda a fisiologia',
    link: '/limiar-de-lactato',
  },
  {
    tag: 'Biomecânica',
    titulo: 'O jeito que seu corpo se move',
    desc: 'Visão computacional transforma um vídeo comum num laboratório de movimento: lemos cada quadro, sem sensor no corpo. Sinais de sobrecarga no movimento, que se escondem no cansaço, ficam claros — antes de virarem dor ou lesão.',
    cor: '#4B7BF5',
    cta: 'Veja a biomecânica',
    link: '/pose-estimation',
  },
  {
    tag: 'Metabolômica',
    titulo: 'A verdade dentro das células',
    desc: '11 metabólitos na saliva (Fitness 11) ou 100 na urina (BioScan 100), lidos em cinco domínios com nota de 0 a 10: metabólitos de recuperação, inflamação e estresse oxidativo que ajudam a ajustar a carga (Salgueiro et al., Metabolomics, 2025).',
    cor: '#4B7BF5',
    cta: 'Conheça a metabolômica',
    link: '/metabolomica',
  },
  {
    tag: 'Veltron Engine AI',
    titulo: 'Onde os 3 viram 1',
    desc: 'Quando o painel de metabolômica é contratado junto com a Fisiologia · limiar de lactato e a Biomecânica computacional, a nossa IA converge as três leituras num laudo só. Sem o painel, cada leitura vem separada.',
    cor: '#4B7BF5',
    cta: 'Conheça a tecnologia',
    link: '#contato',
  },
]

const institutos = ['Veltron', 'Maceió, AL', 'Brasil']

function FaqSection() {
  const [open, setOpen] = React.useState(null)

  const faqs = [
    {
      q: 'Preciso de algum equipamento especial para fazer a análise?',
      a: 'Não. Você não precisa levar nem comprar nada. A avaliação é presencial, nos nossos polos em Maceió: gravamos o vídeo da sua biomecânica na hora e fazemos a coleta de lactato ali mesmo. Basta vir de roupa de treino.',
    },
    {
      q: 'Quanto tempo leva para receber o diagnóstico?',
      a: 'Depende da avaliação: o laudo de biomecânica e lactato sai em poucos dias; a metabolômica, por ser laboratorial, tem prazo um pouco maior. Você recebe tudo em PDF, por e-mail e WhatsApp, com recomendações individualizadas.',
    },
    {
      q: 'Para que tipo de atleta a Veltron é indicada?',
      a: 'Para qualquer atleta que queira tomar decisões de treino baseadas em dados reais — do corredor de rua que quer melhorar seu pace até o ciclista que quer otimizar potência e recuperação. Também atendemos treinadores, equipes e profissionais de saúde que trabalham com esporte.',
    },
    {
      q: 'O que é o Limiar de Lactato e por que é mais preciso que zonas de frequência cardíaca?',
      a: 'O Limiar de Lactato é o ponto exato de intensidade onde o lactato sanguíneo começa a se acumular mais rápido do que o corpo consegue remover. É determinado com coleta capilar real — não estimado por algoritmo. Zonas de frequência cardíaca variam com temperatura, hidratação e fadiga. O lactato não mente.',
    },
    {
      q: 'Como é a coleta de sangue e como me preparo para o teste de lactato?',
      a: 'A coleta é uma microamostra de sangue capilar da polpa digital (ponta do dedo) ou do lóbulo auricular (lóbulo da orelha), inócua ao avaliado. Para o protocolo de limiar de lactato, fique 48 h sem treino intenso. Quem não pode parar faz a opção do lactato mínimo, que não depende da reserva de glicogênio.',
    },
    {
      q: 'O que é metabolômica e por que ela importa para o meu treino?',
      a: 'Metabolômica é a análise de 11 metabólitos na saliva (Fitness 11) ou 100 na urina (BioScan 100) — moléculas que mostram o que está acontecendo dentro das células. Os resultados são lidos em cinco domínios, com nota de 0 a 10, e trazem metabólitos de recuperação, inflamação e estresse oxidativo que ajudam a ajustar a carga (Salgueiro et al., Metabolomics, 2025).',
    },
    {
      q: 'A Veltron atende apenas atletas de Maceió?',
      a: 'As avaliações são presenciais, feitas nos nossos polos em Maceió. Temos pontos em regiões diferentes da cidade e indicamos o mais perto de você — em alguns casos, conseguimos avaliar até no seu local de treino.',
    },
  ]

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq, i) => (
        <div key={i}
          className="rounded-2xl overflow-hidden cursor-pointer"
          style={{ background: '#111111', border: `1px solid ${open === i ? 'rgba(75,123,245,0.3)' : 'rgba(255,255,255,0.07)'}`, transition: 'border-color 0.3s ease' }}
          onClick={() => setOpen(open === i ? null : i)}>
          <div className="flex items-center justify-between px-6 py-5 gap-4">
            <p className="font-sans font-semibold text-sm text-white leading-snug">{faq.q}</p>
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: open === i ? 'rgba(75,123,245,0.15)' : 'rgba(255,255,255,0.05)', transition: 'background 0.3s ease' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={open === i ? '#4B7BF5' : 'rgba(255,255,255,0.4)'} strokeWidth="2.5" strokeLinecap="round"
                style={{ transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease, stroke 0.3s ease' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          {open === i && (
            <div className="px-6 pb-5">
              <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const heroRef = useRef(null)
  const difRef = useRef(null)
  const modRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hi'),
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'power3.out', delay: 0.3 }
      )

      // Diferenciais stagger
      gsap.fromTo('.dif-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: difRef.current, start: 'top 78%' }
        }
      )

      // Modalidades stagger
      gsap.fromTo('.mod-card',
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: modRef.current, start: 'top 78%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  const smoothScrollTo = (id) => {
    const target = document.getElementById(id)
    if (!target) return
    if (window.lenis) {
      window.lenis.scrollTo(target, { duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-[100dvh] bg-[#0A0A0A]">
      <Navbar />

      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-[100dvh] overflow-hidden bg-black">
        <video autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src={mediaUrl('heromidia.mp4')} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.85) 100%)'
        }} />

        <div className="absolute z-10"
          style={{
            bottom: 'clamp(80px, 10vh, 160px)',
            left: 'clamp(16px, 5vw, 72px)',
            right: 'clamp(16px, 5vw, 72px)',
            maxWidth: 660,
          }}>

          <div className="hi">
            <span className="font-sans text-xs text-white/40 uppercase tracking-widest">
              Deep Tech · Ciência do Esporte · Maceió, AL
            </span>
          </div>

          <h1 className="hi font-sans font-bold text-white mt-4"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 4.5rem)', lineHeight: 1.1, wordBreak: 'break-word' }}>
            Você treina forte.{' '}
            <span style={{ color: '#4B7BF5' }}>Mas está evoluindo de verdade?</span>
          </h1>

          <p className="hi mt-4 text-white/65 leading-relaxed"
            style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', maxWidth: 500 }}>
            A Veltron mede no seu corpo o que o relógio não vê: o ritmo certo pra treinar, onde você perde tempo e os sinais de sobrecarga no movimento, antes de virarem dor ou lesão. Ciência no lugar da estimativa.
          </p>

          <div className="hi flex flex-wrap gap-2 mt-5">
            {['Biomecânica computacional', 'Fisiologia · limiar de lactato', 'Metabolômica', 'Convergência'].map(t => (
              <span key={t}
                className="font-sans text-[11px] text-white/50 border border-white/12 rounded-full px-3 py-1"
                style={{ backdropFilter: 'blur(4px)', background: 'rgba(255,255,255,0.04)' }}>
                {t}
              </span>
            ))}
          </div>

          <a href="#modalidades"
            onClick={(e) => { e.preventDefault(); smoothScrollTo('modalidades') }}
            className="hi inline-flex items-center gap-3 mt-8 hover:opacity-90 transition-opacity"
            style={{
              background: 'white', borderRadius: 99, padding: '14px 28px',
              color: '#0A0A0A', fontWeight: 600, fontSize: '0.85rem',
              letterSpacing: '1.5px', textDecoration: 'none',
            }}>
            ESCOLHA SUA MODALIDADE
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full"
              style={{ background: '#0A0A0A' }}>
              <ArrowRight size={13} color="white" />
            </span>
          </a>
        </div>
      </section>

      {/* ─── GUSTAVO CARVALHO ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-5 md:px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-8 lg:gap-16 items-center">

            {/* Foto */}
            <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: '4/5', border: '1px solid rgba(255,255,255,0.07)' }}>
              <img
                src={mediaUrl('sombrahome.PNG')}
                alt="Gustavo Carvalho — Atleta Veltron"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '24px' }}
              />
            </div>

            {/* Texto */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(75,123,245,0.15)', color: '#4B7BF5', border: '1px solid rgba(75,123,245,0.25)' }}>
                  Atleta Veltron
                </span>
                <span className="font-sans text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(75,123,245,0.08)', color: '#7BA7E8', border: '1px solid rgba(75,123,245,0.15)' }}>
                  Pro 6M
                </span>
              </div>

              <h2 className="font-sans font-bold text-white leading-tight mb-2"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
                Gustavo Carvalho.
              </h2>
              <p className="font-sans font-bold mb-6" style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', color: '#4B7BF5' }}>
                1º lugar no ranking nacional de triathlon.
              </p>

              <p className="text-white/60 leading-relaxed mb-4" style={{ fontSize: '0.95rem' }}>
                Gustavo atingiu a máxima performance com o acompanhamento contínuo da <span className="text-white font-semibold">Veltron Engine AI</span> — a inteligência que converge dados de biomecânica, fisiologia e metabolômica em um único diagnóstico integrado.
              </p>
              <p className="text-white/60 leading-relaxed mb-8" style={{ fontSize: '0.95rem' }}>
                Cada zona de treino, cada ajuste técnico e cada decisão de recuperação foi tomada com base em dados reais do seu organismo — não em estimativas. É isso que separa um atleta que treina duro de um atleta que treina certo.
              </p>

              <div className="flex flex-col gap-3 mb-8">
                {[
                  'Biomecânica analisada frame a frame por IA',
                  'Limiares de lactato medidos por coleta real',
                  'Metabolômica para recuperação e adaptação',
                  'Tudo integrado pela Veltron Engine AI',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span style={{ color: '#4B7BF5', marginTop: '2px', flexShrink: 0 }}>✦</span>
                    <p className="text-white/50 text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <a href="#waitlist"
                onClick={(e) => { e.preventDefault(); const t = document.getElementById('waitlist'); if (t && window.lenis) { window.lenis.scrollTo(t, { duration: 1.4 }) } else if (t) { t.scrollIntoView({ behavior: 'smooth' }) } }}
                className="inline-flex items-center gap-3 hover:opacity-90 transition-opacity"
                style={{ background: '#0A2463', borderRadius: 99, padding: '14px 28px', color: 'white', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', textDecoration: 'none' }}>
                QUERO MINHA AVALIAÇÃO
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ─── DIFERENCIAL — seção de alto contraste ─── */}
      <section ref={difRef} id="diferenciais" style={{ background: '#ffffff' }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-24 xl:py-32">

          {/* Header */}
          <div className="max-w-3xl mb-16">
            <span className="font-sans text-xs text-[#0A2463] uppercase tracking-widest">
              O que a gente mede
            </span>
            <h2 className="font-sans mt-3 leading-tight"
              style={{ fontSize: 'clamp(1.6rem, 4vw, 3.2rem)', fontWeight: 800, color: '#0A0A0A' }}>
              Seu relógio te dá número.<br />
              <span style={{ color: '#0A2463' }}>Não te diz por quê.</span>
            </h2>
            <p className="mt-5 text-[#4A4A47] leading-relaxed"
              style={{ fontSize: '1.1rem', maxWidth: 560 }}>
              São 3 coisas que decidem se você evolui — e nenhum app, relógio ou planilha mede de verdade.
            </p>
          </div>

          {/* Grid de diferenciais */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {diferenciais.map((d, i) => (
              <div key={i} className="dif-item rounded-3xl p-7 flex flex-col gap-4"
                style={{ background: '#F8F8F6', border: '1px solid #E5E5E2' }}>
                <span
                  className="font-sans text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full inline-block mb-4"
                  style={{
                    background: d.cor,
                    border: `1px solid ${d.cor}`,
                    color: 'white',
                    fontSize: '10px',
                    fontFamily: 'sans-serif',
                  }}>
                  {d.tag}
                </span>
                <h3 className="font-sans font-bold text-xl" style={{ color: '#0A0A0A' }}>
                  {d.titulo}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#4A4A47' }}>
                  {d.desc}
                </p>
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

          {/* Frase de impacto */}
          <div className="mt-8 rounded-3xl px-8 py-8 flex flex-col lg:flex-row items-center justify-between gap-6"
            style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="max-w-xl">
              <p className="font-sans font-bold text-xl lg:text-2xl text-white text-center lg:text-left mb-2">
                A Veltron não mede o seu desempenho.{' '}
                <span style={{ color: '#7BA7E8' }}>Ela o define.</span>
              </p>
              <p className="text-white/40 text-sm text-center lg:text-left">
                Biomecânica + resposta do lactato + perfil molecular, convergidos num diagnóstico só. Não são dados soltos — é a decisão de treino que nenhum GPS ou wearable consegue te dar.
              </p>
            </div>
            <a href="#modalidades"
              onClick={(e) => { e.preventDefault(); smoothScrollTo('modalidades') }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#0A2463] bg-white whitespace-nowrap hover:opacity-90 transition-opacity flex-shrink-0">
              Ver aplicações
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── ENTENDA A CIÊNCIA (glossário sem jargão) ─── */}
      <EntendaCiencia />

      {/* ─── O QUE VOCÊ RECEBE — LAUDO DE EXEMPLO ─── */}
      <LaudoExemplo seletor link />

      {/* ─── PORTAL DE MODALIDADES ─── */}
      <section id="modalidades" ref={modRef} className="py-16 lg:py-24 xl:py-32 px-6 bg-[#0A0A0A]">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-14">
            <span className="font-mono text-xs text-white/30 uppercase tracking-widest">
              Para qual modalidade?
            </span>
            <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-5xl text-white tracking-tight mt-3">
              Escolha sua modalidade e veja{' '}
              <span className="font-bold" style={{ color: '#4B7BF5' }}>
                como a Veltron trabalha para você
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {modalidades.map((mod, i) => (
              <Link key={i} to={`/${mod.slug}`}
                className="mod-card group relative overflow-hidden rounded-3xl block"
                style={{ height: 'clamp(300px, 55vh, 480px)', textDecoration: 'none' }}>

                {/* Media de fundo */}
                <video autoPlay muted loop playsInline
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={mod.img} />

                {/* Overlay gradiente */}
                <div className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.15) 100%)'
                  }} />

                {/* Borda colorida no hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ border: `2px solid ${mod.color}` }} />

                {/* Conteúdo */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full"
                      style={{
                        background: `${mod.color}20`,
                        border: `1px solid ${mod.color}40`,
                        color: mod.color,
                      }}>
                      {mod.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-sans font-bold text-white mb-2"
                      style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', lineHeight: 1.1 }}>
                      {mod.label}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed mb-5">
                      {mod.desc}
                    </p>
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:gap-3 transition-all duration-300"
                      style={{ color: mod.color }}>
                      Ver avaliações
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VELTRON ENGINE AI ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0A0A0A' }}>
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <span className="font-sans text-xs text-white/30 uppercase tracking-widest">O grande diferencial</span>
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
                  { titulo: 'Gera o diagnóstico', desc: 'Aponta o ponto de ruptura técnica — onde a eficiência despenca — e o que fazer para mudar isso.' },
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
            <div className="rounded-3xl p-6 lg:p-8 flex flex-col gap-4" style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex flex-col gap-3">
                {[
                  { tag: 'Biomecânica', titulo: 'Biomecânica computacional', cor: '#4B7BF5' },
                  { tag: 'Fisiologia', titulo: 'Fisiologia · limiar de lactato', cor: '#4B7BF5' },
                  { tag: 'Metabolômica', titulo: 'Metabolômica', cor: '#4B7BF5' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-4 rounded-2xl px-5 py-4"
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
                          <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 px-2">
                <div className="flex-1 h-px" style={{ background: 'rgba(75,123,245,0.3)' }} />
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4B7BF5" strokeWidth="2" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
                </svg>
                <div className="flex-1 h-px" style={{ background: 'rgba(75,123,245,0.3)' }} />
              </div>
              <div className="rounded-2xl px-5 py-5 flex items-center gap-4" style={{ background: '#4B7BF5' }}>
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

      {/* ─── BASE CIENTÍFICA ─── */}
      <BaseCientifica />

      {/* ─── PHILOSOPHY ─── */}
      <Philosophy />

      {/* ─── WAITLIST ─── */}
      <Waitlist />

      {/* ─── FAQ ─── */}
      <section className="py-16 lg:py-24 xl:py-32 px-6" style={{ background: '#0d0d0d' }}>
        <div className="max-w-[800px] mx-auto">
          <div className="mb-16">
            <span className="font-sans text-xs text-white/30 uppercase tracking-widest">Dúvidas frequentes</span>
            <h2 className="font-sans font-light text-2xl md:text-3xl lg:text-4xl text-white tracking-tight mt-3">
              Perguntas{' '}
              <span className="font-bold" style={{ color: '#4B7BF5' }}>frequentes.</span>
            </h2>
          </div>

          <FaqSection />
        </div>
      </section>

      <Footer />
    </div>
  )
}

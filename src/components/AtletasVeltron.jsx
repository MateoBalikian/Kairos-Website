import { useState } from 'react'
import VideoNaTela from './VideoNaTela'

// Botão "Conheça os atletas Veltron" + cards. O texto de cada card está gravado na própria
// arte; aqui ele vai também como texto para leitores de tela.

const ATLETAS = [
  { id: 'gustavo', nome: 'Gustavo Carvalho', modalidade: 'Triathlon', alt: 'Gustavo Carvalho correndo no Ironman',
    texto: '3º geral e 2º na categoria 40 a 44 anos no Ironman San Juan 2026, Argentina, em 8h53min51s. 2º na categoria no Ironman Brasil 2025, em 8h54min16s, com vaga para o Mundial.' },
  { id: 'alex', video: true, nome: 'Alex Pinheiro', modalidade: 'Ultraman', alt: 'Alex Pinheiro na bike com as articulações marcadas',
    texto: '4º lugar geral no Quíntuplo Contínuo, Brasil Ultra Tri 2026. 19 km de natação, 900 km de ciclismo e 211 km de corrida.' },
  { id: 'henrique', video: true, nome: 'Henrique Siqueira', modalidade: 'Triatlo', alt: 'Henrique Siqueira correndo no Ôxe Triatlo com as articulações marcadas',
    texto: 'Campeão geral do Ôxe Triatlo Paraíso 2026, distância olímpica, em 2h03min23s. Liderou da natação à chegada. Corrida analisada por vídeo em plena prova. Imagens: Foco Radical.' },
  { id: 'eliantony', video: true, nome: 'Eliantony Ferreira', modalidade: 'Natação', alt: 'Eliantony Ferreira nadando crawl em direção à câmera',
    texto: '1º nos 50 m borboleta no Aquarace 2026, em 25"76, à frente de nadadores olímpicos. Melhor tempo de todas as categorias. 22"98 nos 50 m livre, piscina de 25 m, e recorde alagoano dos 100 m medley, com 57"36.' },
  // Matheus: a arte ainda não tem foto (o pacote pede trocar matheus.jpg quando chegar)
  { id: 'matheus', nome: 'Matheus Lacerda', modalidade: 'Triatlo', alt: 'Resultados de Matheus Lacerda no Ôxe Triatlo Paraíso 2026',
    texto: '1º na categoria 25 a 29 anos no Ôxe Triatlo Paraíso 2026, Sprint, em 1h07min30s. 8º lugar geral no Sprint masculino.' },
]

export default function AtletasVeltron() {
  const [aberto, setAberto] = useState(false)

  return (
    <section className="pb-16 lg:pb-24 px-5 md:px-6" style={{ background: '#0A0A0A' }}>
      <div className="max-w-[900px] mx-auto">
        <button type="button" aria-expanded={aberto} aria-controls="atletas" onClick={() => setAberto(!aberto)}
          className="block mx-auto font-sans font-semibold hover:opacity-90 transition-opacity"
          style={{ background: 'white', color: '#0A0A0A', border: 0, borderRadius: 99, padding: '16px 30px', fontSize: '1.05rem', cursor: 'pointer' }}>
          {aberto ? 'Fechar atletas' : 'Conheça os atletas Veltron'}
        </button>

        <div id="atletas" hidden={!aberto} className="mt-11">
          {aberto && (
            <>
              <h2 className="font-sans font-light text-white mb-7" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.6rem)' }}>
                Atletas <span className="font-bold" style={{ color: '#4B7BF5' }}>Veltron.</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ATLETAS.map((a) => (
                  <article key={a.id} className="relative rounded-3xl overflow-hidden md:last:odd:col-span-2 md:last:odd:justify-self-center md:last:odd:w-[calc(50%-12px)]" style={{ aspectRatio: '9/16', background: '#101A2C', border: '1px solid rgba(255,255,255,0.1)' }}>
                    {a.video
                      ? <VideoNaTela src={`/atletas/${a.id}`} alt={a.alt} className="w-full h-full object-cover block" />
                      : <img src={`/atletas/${a.id}.jpg`} alt={a.alt} className="w-full h-full object-cover block" />}
                    <div className="sr-only">
                      <h3>{a.nome}</h3>
                      <p>{a.modalidade}. {a.texto}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

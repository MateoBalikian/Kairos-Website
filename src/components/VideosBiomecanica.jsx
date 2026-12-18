import { useRef, useState } from 'react'
import VideoNaTela from './VideoNaTela'

// "Por que importa" da página Biomecânica: um vídeo real por modalidade, em abas.
// Os números ficam aqui, fora do vídeo, para corrigir sem regravar.

const ABAS = [
  {
    id: 'esteira', nome: 'Esteira', titulo: 'Corrida na esteira',
    alt: 'Corrida na esteira com as articulações marcadas',
    texto: 'Velocidade controlada, com movimento e lactato lidos no mesmo estágio. De 9 para 10 km/h, o lactato deste atleta subiu de 1,9 para 4,6 mmol/L.',
    dados: [['Velocidade', '10 km/h'], ['Lactato', '4,6 mmol/L'], ['Oscilação do tronco', '9,6°'], ['Cadência', '174 passos/min']],
    nota: 'Teste real. Leitura 2D por vídeo; valores individuais deste atleta.',
  },
  {
    id: 'rua', nome: 'Rua', titulo: 'Corrida na rua',
    alt: 'Corrida de rua em prova com as articulações marcadas',
    texto: 'O movimento como ele acontece na prova, sem sensor no corpo. Mostra como o atleta apoia, flexiona e impulsiona no asfalto.',
    dados: [['Joelho no apoio', '≈ 138°'], ['Inclinação do tronco', '≈ 6°'], ['Contato com o solo', '≈ 59% do passo'], ['Fase de voo', '≈ 41% do passo']],
    nota: 'Vídeo de prova em câmera lenta. Leitura 2D, valores aproximados. Imagens: Foco Radical.',
  },
  {
    id: 'bike', nome: 'Bike', titulo: 'Bike',
    // escondida até refazer o rastreio: neste vídeo o esqueleto pula e a linha laranja é ruído (pacote de 18/12)
    oculta: true,
    alt: 'Ciclista no rolo, vistas lateral e frontal, com as articulações marcadas',
    texto: 'A visão computacional devolve o que o olho humano não acompanha numa pedalada de 90 rotações por minuto: o ângulo de cada articulação em cada ponto do giro, a diferença entre um giro e outro e a mudança da postura quando a carga sobe.',
    dados: [['Articulações', 'joelho, quadril e tornozelo nos 360° do giro'], ['Eficiência mecânica', 'balanço no selim, tronco e joelho fora da linha'], ['Quadril no alto, acima de 225 W', 'de 59–66° para 46–56°'], ['Extensão do joelho, acima de 225 W', 'de 156–162° para 147–152°']],
    leitura: {
      titulo: 'Como ler a linha laranja',
      texto: 'O pedal sempre gira num círculo perfeito, preso ao pedivela: é a linha tracejada. A linha laranja é o caminho real do pé.',
      itens: [
        ['Acompanha o círculo:', 'o pé gira junto com o pedal e a força tende a seguir a direção do giro.'],
        ['Achatada ou com quinas no alto e embaixo:', 'sugere pontos mortos, onde a força quase não empurra o pedivela, típico de quem só "pisa" o pedal.'],
        ['Laços e oscilações:', 'o tornozelo sobe e desce demais e parte da força se perde no tornozelo antes de chegar ao pedal.'],
        ['Deslocada para frente ou para trás:', 'altura ou recuo do selim a revisar.'],
      ],
      nota: 'O vídeo mede movimento, não força. A linha mostra onde a força tende a se perder; para medir a força em cada ponto do giro, o laudo pode ser cruzado com um pedal medidor de potência.',
    },
    nota: 'Teste real, leitura 2D por vídeo, comparando 140–220 W com 240–280 W.',
  },
  {
    id: 'natacao', nome: 'Natação', titulo: 'Natação',
    alt: 'Nado crawl em vista lateral com as articulações marcadas',
    texto: 'A braçada vista de lado, abaixo da superfície, onde o nadador e o técnico quase nunca conseguem olhar.',
    dados: [['Braçada', 'entrada, puxada e recuperação'], ['Cotovelo', 'posição durante a puxada'], ['Corpo', 'alinhamento na água'], ['Pernas', 'ação e simetria']],
    nota: 'Leitura 2D por vídeo.',
  },
].filter((a) => !a.oculta)

export default function VideosBiomecanica() {
  const [sel, setSel] = useState(0)
  const botoes = useRef([])
  const aba = ABAS[sel]

  const teclado = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (sel + d + ABAS.length) % ABAS.length
    setSel(n)
    botoes.current[n]?.focus()
  }

  return (
    <>
      <div role="tablist" aria-label="Modalidade" className="flex flex-wrap gap-2 mb-8">
        {ABAS.map((a, i) => (
          <button key={a.id} type="button" role="tab" id={`aba-${a.id}`} aria-controls="painel-biomecanica" aria-selected={i === sel}
            tabIndex={i === sel ? 0 : -1} ref={(el) => { botoes.current[i] = el }} onClick={() => setSel(i)} onKeyDown={teclado}
            className="font-sans text-sm rounded-full px-5 py-2.5 transition-colors"
            style={{ background: i === sel ? '#4B7BF5' : 'transparent', color: i === sel ? '#0A0A0A' : 'rgba(255,255,255,0.8)', fontWeight: i === sel ? 700 : 400, border: `1px solid ${i === sel ? '#4B7BF5' : 'rgba(255,255,255,0.22)'}`, cursor: 'pointer' }}>
            {a.nome}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="painel-biomecanica" aria-labelledby={`aba-${aba.id}`} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <VideoNaTela key={aba.id} src={`/biomecanica/${aba.id}`} alt={aba.alt}
          className="w-full h-[420px] lg:h-[560px] rounded-3xl object-contain bg-black" />
        <div className="min-w-0">
          <h3 className="font-sans font-bold text-white mb-3" style={{ fontSize: '1.5rem' }}>{aba.titulo}</h3>
          <p className="text-white/65 leading-relaxed mb-6">{aba.texto}</p>
          <dl className="mb-5">
            {aba.dados.map(([rotulo, valor]) => (
              <div key={rotulo} className="flex justify-between gap-5 py-3.5" style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
                <dt className="text-white/75">{rotulo}</dt>
                <dd className="font-bold text-white text-right">{valor}</dd>
              </div>
            ))}
          </dl>
          {aba.leitura && (
            <details className="rounded-xl px-4 py-3 mb-4" style={{ border: '1px solid rgba(75,123,245,0.3)' }}>
              <summary className="font-semibold text-white cursor-pointer">{aba.leitura.titulo}</summary>
              <p className="text-white/65 text-sm leading-relaxed mt-3">{aba.leitura.texto}</p>
              <ul className="list-disc pl-5 my-3 flex flex-col gap-2 text-white/65 text-sm leading-relaxed">
                {aba.leitura.itens.map(([forma, sentido]) => <li key={forma}><b className="text-white">{forma}</b> {sentido}</li>)}
              </ul>
              <p className="text-white/50 text-sm">{aba.leitura.nota}</p>
            </details>
          )}
          <p className="text-white/50 text-sm">{aba.nota}</p>
        </div>
      </div>
    </>
  )
}

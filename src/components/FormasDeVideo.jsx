// As duas formas de gravar o vídeo. Usado na página Biomecânica e junto dos preços (Precos.jsx).

const FORMAS = [
  { titulo: 'Só a biomecânica (Essencial)', texto: 'Gravamos o seu movimento e analisamos ângulos, simetria e técnica. Para quem quer começar pela técnica.' },
  { titulo: 'Durante o teste de limiar', texto: 'Gravamos o seu movimento enquanto medimos o lactato. Mostra como a sua técnica muda quando o esforço sobe, e as duas leituras saem cruzadas no laudo.' },
]

export default function FormasDeVideo() {
  return (
    <div>
      <h3 className="font-sans font-bold text-white mb-6 leading-tight" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.9rem)' }}>
        Escolha como fazer a sua análise de vídeo
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {FORMAS.map((f) => (
          <div key={f.titulo} className="rounded-3xl p-6 lg:p-8" style={{ background: '#111111', border: '1px solid rgba(75,123,245,0.3)' }}>
            <h4 className="font-sans font-bold text-white mb-3" style={{ fontSize: '1.1rem' }}>{f.titulo}</h4>
            <p className="text-white/60 text-sm leading-relaxed">{f.texto}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

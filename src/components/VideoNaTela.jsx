import { useEffect, useRef, useState } from 'react'

// Vídeo mudo em laço que só carrega e toca quando está na tela. Com "reduzir movimento"
// ligado, ou se o navegador bloquear, fica parado com os controles à mostra.
// `src` sem extensão: usa <src>.mp4 e a capa <src>.jpg.

const menosMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function VideoNaTela({ src, alt, className }) {
  const ref = useRef(null)
  const [controles, setControles] = useState(menosMovimento)

  useEffect(() => {
    const v = ref.current
    if (menosMovimento()) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch((erro) => { if (erro.name === 'NotAllowedError') setControles(true) })
      else v.pause()
    }, { threshold: 0.25 })
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  return (
    <video ref={ref} src={`${src}.mp4`} poster={`${src}.jpg`} muted loop playsInline preload="none"
      controls={controles} aria-label={alt} className={className} />
  )
}

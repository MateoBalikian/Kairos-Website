// "Três camadas, um laudo só": visual do Pedro (17/12/2026). As cores indicam de quais leituras sai cada resposta.

const CSS = `
.tc{--azul:#4d7df5;--verde:#45c4ad;--claro:#f2f2f2;--cinza:#a9adb5;max-width:1200px;margin:0 auto;padding:0;color:#fff;font-family:"DM Sans",system-ui,sans-serif;box-sizing:border-box}
.tc *{box-sizing:border-box}
.tc .camadas{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.tc .camada{background:#15171b;border:1px solid #262a31;border-radius:20px;padding:24px;display:flex;flex-direction:column}
.tc .camada svg{width:100%;height:170px;display:block;margin-bottom:18px}
.tc h3{font-weight:700;font-size:20px;margin:0 0 8px;color:var(--c)}
.tc p{margin:0;color:var(--cinza);font-size:16px;line-height:1.5}
.tc .liga{display:block;width:100%;height:84px}
.tc .liga path{fill:none;stroke-width:2;vector-effect:non-scaling-stroke}
.tc .laudo{max-width:820px;margin:0 auto;background:#15171b;border:1px solid var(--azul);border-radius:20px;padding:26px 30px}
.tc .laudo h3{font-size:24px;color:#fff;margin-bottom:12px}
.tc .laudo li{display:grid;grid-template-columns:64px 190px 1fr;gap:16px;align-items:center;padding:14px 0;border-top:1px solid #2a2e36;font-size:16px}
.tc .laudo ul{list-style:none;margin:0;padding:0}
.tc .laudo span{color:var(--cinza);line-height:1.45}
.tc .pts{display:flex;gap:6px}.tc .pts i{width:12px;height:12px;border-radius:50%;background:var(--c)}
.tc .nota{font-size:14px;text-align:center;margin-top:18px}
.tc text{font:600 13px "DM Sans",system-ui,sans-serif}
@media(max-width:760px){.tc .camadas{grid-template-columns:1fr;gap:14px}.tc .liga{display:none}.tc .laudo{margin-top:28px;padding:22px}.tc .laudo li{grid-template-columns:64px 1fr}.tc .laudo li span{grid-column:1/-1}.tc .camada svg{height:150px}}
`

export default function TresCamadas() {
  return (
    <div className="tc">
      <style>{CSS}</style>
      <div className="camadas">
      <div className="camada" style={{ '--c': 'var(--azul)' }}>
      <svg viewBox="0 0 280 150" role="img" aria-label="Curva de lactato com LL1 e LL2 e a curva da reavaliação deslocada para a direita">
      <path d="M14 132H268" stroke="#3a3f49"/>
      <path d="M52 112C112 110 152 100 186 76S226 34 240 12" fill="none" stroke="#8ea9ee" strokeWidth="2.5" strokeDasharray="6 6"/>
      <path d="M20 112C80 110 116 100 150 76S190 34 204 12" fill="none" stroke="#4d7df5" strokeWidth="4" strokeLinecap="round"/>
      <path d="M94 104V132M150 76V132" stroke="#6d7380" strokeDasharray="3 4"/>
      <circle cx="94" cy="103.5" r="6" fill="#4d7df5"/><circle cx="150" cy="76" r="6" fill="#4d7df5"/>
      <text x="94" y="148" fill="#c9ccd3" textAnchor="middle">LL1</text><text x="150" y="148" fill="#c9ccd3" textAnchor="middle">LL2</text>
      <text x="210" y="104" fill="#8ea9ee" textAnchor="start">evolução</text><path d="M212 86h36m-7-6 7 6-7 6" fill="none" stroke="#8ea9ee" strokeWidth="2"/>
      </svg>
      <h3>Fisiologia</h3><p>O limiar de lactato mostra até onde o seu corpo sustenta o ritmo.</p></div>
      <div className="camada" style={{ '--c': 'var(--claro)' }}>
      <svg viewBox="40 0 150 120" role="img" aria-label="Corredor com as articulações marcadas e o ângulo do joelho">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5">
      <path d="M114 70 100 94 70 92 64 102M123 34 140 50 154 38" stroke="#7d838f"/>
      <path d="M124 30 114 70 140 82 134 108 147 110M123 34 104 50 118 62" stroke="#f2f2f2"/>
      <path d="M125.5 75.3A16 16 0 0 0 136.4 97.6" stroke="#45c4ad" strokeWidth="3"/></g>
      <circle cx="129" cy="17" r="8.5" fill="#f2f2f2"/>
      <g fill="#4d7df5" stroke="#15171b" strokeWidth="1"><circle cx="123" cy="34" r="4"/><circle cx="104" cy="50" r="4"/><circle cx="114" cy="70" r="4"/><circle cx="140" cy="82" r="4"/><circle cx="134" cy="108" r="4"/><circle cx="100" cy="94" r="4"/><circle cx="70" cy="92" r="4"/></g>
      <path d="M50 115H182" stroke="#3a3f49"/>
      </svg>
      <h3>Biomecânica</h3><p>O vídeo mostra como você se move: ângulos, simetria e técnica.</p></div>
      <div className="camada" style={{ '--c': 'var(--verde)' }}>
      <svg viewBox="0 0 280 150" role="img" aria-label="Cinco domínios metabólicos em barras, de 0 a 10">
      <g strokeWidth="12" strokeLinecap="round"><path d="M24 16H256M24 43H256M24 70H256M24 97H256M24 124H256" stroke="#262b33"/>
      <path d="M24 16H196M24 43H150M24 70H222M24 97H112M24 124H178" stroke="#45c4ad"/></g>
      <text x="18" y="149" fill="#c9ccd3">0</text><text x="262" y="149" fill="#c9ccd3" textAnchor="end">10</text>
      </svg>
      <h3>Metabolômica</h3><p>Os metabólitos mostram como você se recupera, em cinco domínios.</p></div>
      </div>
      <svg className="liga" viewBox="0 0 1200 84" preserveAspectRatio="none" aria-hidden="true">
      <path d="M192 0C192 56 560 30 588 84" stroke="#4d7df5"/><path d="M600 0V84" stroke="#f2f2f2"/><path d="M1008 0C1008 56 640 30 612 84" stroke="#45c4ad"/></svg>
      <div className="laudo"><h3>O seu laudo</h3><ul>
      <li><div className="pts"><i style={{ '--c': 'var(--azul)' }}></i></div><b>Zonas de treino</b><span>Z1 a Z5, com os seus próprios limiares</span></li>
      <li><div className="pts"><i style={{ '--c': 'var(--azul)' }}></i><i style={{ '--c': 'var(--claro)' }}></i></div><b>Ajustes de técnica</b><span>O que muda no movimento quando o esforço sobe</span></li>
      <li><div className="pts"><i style={{ '--c': 'var(--azul)' }}></i><i style={{ '--c': 'var(--claro)' }}></i><i style={{ '--c': 'var(--verde)' }}></i></div><b>Carga e recuperação</b><span>Quando apertar e quando segurar</span></li>
      </ul></div>
      <p className="nota">As cores mostram de quais leituras sai cada resposta. A metabolômica entra com o painel contratado. Gráficos ilustrativos.</p>
    </div>
  )
}

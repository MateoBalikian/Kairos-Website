// Os dois limiares, com peso no LL1 para quem não é atleta (texto e visual do Pedro, 18/12/2026).
// Estudo: Wolpern et al., 2015. Melhoraram o VO2máx 12 de 12 (pelo limiar) contra 5 de 12 (% da FC de reserva).

const CSS = `
.l1{--azul:#4d7df5;--verde:#45c4ad;--cinza:#a9adb5;--card:#15171b;--borda:#262a31;max-width:1180px;margin:0 auto;padding:64px 24px;color:#fff;font-family:"DM Sans",system-ui,sans-serif;box-sizing:border-box}
.l1 *{box-sizing:border-box}
.l1 small{color:#8a8a8a;letter-spacing:.12em;font-size:13px}
.l1 h2{font-weight:300;font-size:clamp(28px,4.2vw,44px);line-height:1.15;margin:12px 0 32px}
.l1 h2 b{color:var(--verde);display:block}
.l1 .cards{display:grid;grid-template-columns:1.35fr 1fr;gap:24px}
.l1 .card{background:var(--card);border:1px solid var(--borda);border-radius:20px;padding:28px}
.l1 .card.destaque{border-color:var(--verde);box-shadow:0 0 0 1px var(--verde) inset}
.l1 .card .tag{font-size:13px;font-weight:600;letter-spacing:.08em;color:var(--verde)}
.l1 .card.ll2 .tag{color:var(--azul)}
.l1 h3{font-weight:700}
.l1 .card h3{font-size:24px;margin:8px 0 12px}
.l1 .card p{color:var(--cinza);font-size:17px;line-height:1.55;margin:0 0 10px}
.l1 .card p strong{color:#fff}
.l1 .meio{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;margin-top:56px}
.l1 svg{width:100%;height:auto;display:block}
.l1 svg text{font:500 14px "DM Sans",system-ui,sans-serif;fill:var(--cinza)}
.l1 h3.sub{font-size:26px;margin:0 0 18px}
.l1 .publicos{display:grid;grid-template-columns:1fr 1fr;gap:14px;list-style:none;margin:0;padding:0}
.l1 .publicos li{background:var(--card);border-left:3px solid var(--verde);border-radius:12px;padding:16px 18px}
.l1 .publicos b{display:block;font-size:18px;margin-bottom:4px}
.l1 .publicos span{color:var(--cinza);font-size:15px;line-height:1.45}
.l1 .evid{display:flex;gap:36px;align-items:center;flex-wrap:wrap;margin-top:48px;background:var(--card);border:1px solid var(--borda);border-radius:20px;padding:26px 30px}
.l1 .num{font-size:54px;font-weight:700;line-height:1}
.l1 .num.v{color:var(--verde)}.l1 .num.c{color:#8a93a6}
.l1 .num small{display:block;font-size:15px;font-weight:400;color:#fff;letter-spacing:0;margin-top:6px}
.l1 .evid p{flex:1 1 300px;margin:0;color:var(--cinza);font-size:16px;line-height:1.5}
.l1 .evid cite{display:block;font-style:normal;font-size:13px;color:#7d8597;margin-top:8px}
.l1 .fecho{font-size:22px;font-weight:600;margin:36px 0 0}.l1 .fecho em{font-style:normal;color:var(--verde)}
@media(max-width:820px){.l1 .cards,.l1 .meio{grid-template-columns:1fr}.l1 .publicos{grid-template-columns:1fr}.l1 .evid{gap:22px}}
`

export default function LimiarParaTodos() {
  return (
    <div style={{ background: '#0A0A0A' }}>
      <style>{CSS}</style>
      <section className="l1" aria-labelledby="l1-titulo">
      <small>OS DOIS LIMIARES</small>
      <h2 id="l1-titulo">Para a maioria das pessoas,<b>o limiar mais importante é o primeiro.</b></h2>
      <div className="cards">
        <article className="card destaque">
          <span className="tag">LL1 · PRIMEIRO LIMIAR</span>
          <h3>Até onde o corpo se adapta com segurança</h3>
          <p>Para quem está saindo do sedentarismo, quer emagrecer, cuidar da saúde ou começa no esporte, é a <strong>principal ferramenta do treino</strong>: garante a adaptação do corpo sem comprometer a integridade física.</p>
          <p>Para o atleta, é a base da resistência, o ritmo do longão e da prova longa.</p>
        </article>
        <article className="card ll2">
          <span className="tag">LL2 · SEGUNDO LIMIAR</span>
          <h3>O limite do esforço que o corpo ainda equilibra</h3>
          <p>Acima dele, o lactato acumula e a fadiga chega rápido. É onde o atleta controla a dose fina de intensidade. Esse estímulo é um dos que mais deslocam a curva para a direita, mas, em excesso, aumenta o risco de lesão e de excesso de treino.</p>
        </article>
      </div>
      <div className="meio">
        <svg viewBox="0 0 520 340" role="img" aria-label="Curva de lactato: a faixa até o LL1 aparece em verde como zona segura de adaptação; o LL2 fica mais à direita, onde a curva sobe rápido">
          <rect x="50" y="30" width="190" height="260" fill="#45c4ad" opacity=".16"/>
          <text x="145" y="62" textAnchor="middle" style={{ fill: '#45c4ad', fontWeight: '700' }}>zona segura</text>
          <text x="145" y="82" textAnchor="middle" style={{ fill: '#45c4ad' }}>de adaptação</text>
          <path d="M50 290H500" stroke="#3a3f49"/>
          <path d="M50 30V290" stroke="#3a3f49"/>
          <path d="M50 262C130 260 200 254 240 244S340 210 380 160S450 60 480 30" fill="none" stroke="#fff" strokeWidth="3"/>
          <line x1="240" y1="244" x2="240" y2="290" stroke="#45c4ad" strokeDasharray="4 4"/>
          <circle cx="240" cy="244" r="8" fill="#45c4ad" stroke="#fff" strokeWidth="2"/>
          <line x1="392" y1="146" x2="392" y2="290" stroke="#4d7df5" strokeDasharray="4 4" opacity=".6"/>
          <circle cx="392" cy="146" r="6" fill="#4d7df5"/>
          <text x="240" y="314" textAnchor="middle" style={{ fill: '#45c4ad', fontWeight: '700', fontSize: '17px' }}>LL1</text>
          <text x="392" y="314" textAnchor="middle" style={{ fill: '#4d7df5' }}>LL2</text>
          <text x="500" y="282" textAnchor="end">intensidade</text>
          <text x="58" y="24">lactato</text>
        </svg>
        <div>
          <h3 className="sub">Por que o LL1 importa para quem não é atleta</h3>
          <ul className="publicos">
            <li><b>Sedentarismo</b><span>Começar a se mexer numa intensidade que o corpo aguenta, sem dor nem lesão.</span></li>
            <li><b>Emagrecimento</b><span>Perto do LL1 o corpo usa mais gordura como combustível, e o treino dura mais.</span></li>
            <li><b>Saúde</b><span>Pressão, glicemia e disposição melhoram com um estímulo repetido toda semana.</span></li>
            <li><b>Iniciação</b><span>Construir a base aeróbia antes dos treinos intensos.</span></li>
          </ul>
        </div>
      </div>
      <div className="evid">
        <div className="num v">100%<small>treino pelo limiar</small></div>
        <div className="num c">42%<small>treino por % da FC</small></div>
        <p>Adultos sedentários que melhoraram o condicionamento em 12 semanas. Treinar pelo limiar medido, e não por fórmulas de frequência cardíaca, faz mais pessoas responderem ao treino.{' '}
        <cite>Wolpern et al., BMC Sports Science, Medicine and Rehabilitation, 2015</cite></p>
      </div>
      <p className="fecho">Atleta: a base. Todos os outros: <em>o caminho seguro.</em></p>
      </section>
    </div>
  )
}

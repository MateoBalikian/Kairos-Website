// Rótulos legíveis para os valores dos selects dos formulários.
// Usados para montar as mensagens de WhatsApp com texto amigável
// em vez do valor cru do <option> (ex.: "performance").

export const planoLabels = {
  essencial: 'Avaliação Essencial — R$350',
  performance: 'Avaliação Performance — R$690',
  completo: 'Avaliação Completa (Wingate + lactato mínimo) — R$840',
  'fitness-11': 'Metabolômica Fitness 11 (saliva) — R$1.450',
  'bioscan-100': 'Metabolômica BioScan 100 (urina) — R$2.250',
  'perf-bioscan': 'Performance + BioScan 100 — R$2.650',
  reavaliacao: 'Reavaliação — 30% de desconto',
  pro6m: 'Pro 6M Bike · Run · Swim — de R$3.290 por R$2.390 (6x R$398,33)',
  'pro6m-tri': 'Tri Pro 6M — de R$3.690 por R$2.590 (6x R$431,67)',
  'pro6m-urina': 'Pro 6M com urina — de R$3.690 por R$2.890 (Tri R$3.090)',
  'pro6m-completo': 'Pro 6M Completo — de R$4.990 por R$3.790 (6x R$631,67)',
  'pro6m-tri-completo': 'Tri Pro 6M Completo — de R$5.390 por R$3.990 (6x R$665)',
  // chaves antigas, para leads que ainda cheguem com elas
  express: 'Avaliação Express (antiga)',
  mapa: 'Mapa Fisiometabólico (antigo)',
  evolution: 'Veltron Evolution (antigo)',
  'nao-sei': 'Ainda não sei',
}

// Opções do campo "Plano de interesse" dos formulários (na ordem em que aparecem).
export const planosDoFormulario = [
  'essencial', 'performance', 'completo', 'fitness-11', 'bioscan-100', 'perf-bioscan', 'reavaliacao',
  'pro6m', 'pro6m-tri', 'pro6m-urina', 'pro6m-completo', 'pro6m-tri-completo', 'nao-sei',
]

export const objetivoLabels = {
  'melhorar-performance': 'Melhorar performance',
  'prevenir-lesao': 'Prevenir lesão',
  'acompanhar-evolucao': 'Acompanhar evolução',
  outro: 'Outro',
}

// Converte um valor para seu rótulo legível; cai para o próprio valor
// ou "Não informado" quando vazio.
export const labelFor = (map, value) => map[value] || value || 'Não informado'

// Monta a mensagem de WhatsApp do lead em tom sóbrio e profissional.
// `intro` é a frase de abertura (em 1ª pessoa); `linhas` é uma lista de
// pares [rótulo, valor] — linhas com valor vazio são omitidas; `email`
// vai discreto no rodapé. Usa *negrito* e _itálico_ do WhatsApp.
export function buildLeadMessage({ intro, linhas = [], email }) {
  const corpo = linhas
    .filter(([, valor]) => valor && String(valor).trim())
    .map(([rotulo, valor]) => `*${rotulo}:* ${valor}`)
    .join('\n')
  let msg = `Olá, equipe Veltron.\n\n${intro}`
  if (corpo) msg += `\n\n${corpo}`
  msg += `\n\nFico no aguardo para os próximos passos.`
  if (email) msg += `\n\n_Contato: ${email}_`
  return msg
}

// Trecho da abertura conforme a(s) modalidade(s) marcada(s) no formulário.
// 1 modalidade -> cita ela ("da minha corrida"); várias ou nenhuma -> vazio
// (abertura neutra), evitando dizer "da minha corrida" para um triatleta.
export function introEsporte(modalidades) {
  if (!Array.isArray(modalidades) || modalidades.length !== 1) return ''
  const trechos = {
    Corrida: ' da minha corrida',
    Ciclismo: ' do meu ciclismo',
    Natação: ' da minha natação',
    Triathlon: ' do meu triathlon',
  }
  return trechos[modalidades[0]] || ''
}

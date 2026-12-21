export type GlossaryTerm = {
  name: string
  meaning: string
  example: string
  category: 'Fundamentos' | 'Operações de SOC' | 'Análise e controles'
  aliases?: string[]
  source?: string
}

export const glossary: GlossaryTerm[] = [
  { name: 'Alerta', category: 'Operações de SOC', aliases: ['sinal', 'alerta transacional'],
    meaning: 'Aviso de que alguma atividade merece atenção. Um alerta ainda não confirma que houve um incidente.',
    example: 'No laboratório, uma transferência fora do padrão é um sinal para investigar, não uma prova de fraude.' },
  { name: 'Autenticação e autorização', category: 'Fundamentos', aliases: ['identidade', 'permissão', 'login'],
    meaning: 'Autenticar é verificar quem está tentando entrar. Autorizar é decidir o que essa pessoa pode fazer.',
    example: 'Uma conta pode entrar no sistema sem ter permissão para aprovar uma transferência.' },
  { name: 'Blue Team', category: 'Fundamentos', aliases: ['time azul', 'equipe de defesa'],
    meaning: 'Equipe ou área de cibersegurança que trabalha para proteger, monitorar e defender sistemas.',
    example: 'O projeto segue essa perspectiva: analisar os sinais e recomendar controles para reduzir o risco.' },
  { name: 'Cenário sintético', category: 'Fundamentos', aliases: ['simulado', 'fictício'],
    meaning: 'Exercício criado para praticar uma situação, sem usar os registros privados de um caso real.',
    example: 'O laboratório pratica triagem sem utilizar logs ou infraestrutura da C&M.' },
  { name: 'Contenção', category: 'Operações de SOC', aliases: ['conter', 'bloqueio', 'revogação'],
    meaning: 'Medida para limitar o dano ou impedir que um incidente continue se espalhando. Não é a mesma coisa que recuperar a operação.',
    example: 'Suspender temporariamente uma sessão suspeita, com autorização, pode limitar novas operações.' },
  { name: 'Credencial legítima', category: 'Fundamentos', aliases: ['credenciais', 'conta válida', 'senha', 'token'],
    meaning: 'Informação ou recurso de acesso reconhecido pelo sistema, como uma senha ou um token válido. Sua validade não garante que quem o usou tinha permissão.',
    example: 'O relatório trata o uso indevido de credenciais como hipótese divulgada na investigação, não como conclusão própria.' },
  { name: 'CVE', category: 'Análise e controles', aliases: ['vulnerabilidade', 'Common Vulnerabilities and Exposures'],
    meaning: 'Identificador padronizado usado para referenciar uma vulnerabilidade divulgada. Um incidente pode acontecer sem explorar uma CVE conhecida.',
    example: 'O relatório não identifica um CVE nas fontes consultadas. Isso não prova que não havia vulnerabilidades.',
    source: 'https://www.cve.org/About/Overview' },
  { name: 'Escalonamento', category: 'Operações de SOC', aliases: ['escalar', 'encaminhamento'],
    meaning: 'Encaminhar um caso à equipe ou à pessoa com autoridade e conhecimento para tomar a próxima decisão.',
    example: 'Na simulação, o analista registra as evidências e aciona as áreas de Pagamentos e Resposta.' },
  { name: 'Evidência e hipótese', category: 'Análise e controles', aliases: ['indício', 'inferência', 'lacuna'],
    meaning: 'Evidência é a informação que ajuda a sustentar uma conclusão. Hipótese é uma explicação que ainda precisa ser confirmada.',
    example: 'Um horário registrado no sistema é evidência; dizer quem estava usando a conta é uma hipótese até haver confirmação.' },
  { name: 'Falso positivo', category: 'Operações de SOC', aliases: ['alarme falso', 'alerta indevido'],
    meaning: 'Quando a detecção sinaliza como suspeita uma atividade que, após verificação, era legítima ou esperada.',
    example: 'Uma transação incomum pode ter sido aprovada como exceção. A triagem verifica isso antes de tratá-la como fraude.' },
  { name: 'Log', category: 'Operações de SOC', aliases: ['logs', 'evento', 'registro de auditoria'],
    meaning: 'Registro de algo que aconteceu em um sistema, como uma tentativa de login ou uma ação feita por uma conta.',
    example: 'No exercício, o registro do alerta é comparado aos horários de autenticação para verificar se as atividades coincidem.' },
  { name: 'MITRE ATT&CK', category: 'Análise e controles', aliases: ['ataque', 'técnica', 'T1650', 'T1078', 'T1657', 'Navigator'],
    meaning: 'Base de conhecimento que dá nomes e códigos a comportamentos observados em ataques. O mapeamento organiza a análise; não confirma que a técnica aconteceu.',
    example: 'O relatório usa T1078 para classificar a hipótese de uso indevido de uma conta válida.',
    source: 'https://attack.mitre.org/' },
  { name: 'NIST CSF 2.0', category: 'Análise e controles', aliases: ['Cybersecurity Framework', 'governar', 'identificar', 'proteger', 'detectar', 'responder', 'recuperar'],
    meaning: 'Guia para organizar a gestão de riscos de cibersegurança em seis funções: Governar, Identificar, Proteger, Detectar, Responder e Recuperar.',
    example: 'Pedir uma segunda aprovação para uma transferência sensível é um controle ligado à função Proteger.',
    source: 'https://www.nist.gov/cyberframework' },
  { name: 'SOC', category: 'Fundamentos', aliases: ['Security Operations Center', 'centro de operações de segurança'],
    meaning: 'Centro de Operações de Segurança. É a função que acompanha alertas, investiga sinais e coordena ou encaminha respostas.',
    example: 'No laboratório, o analista registra o alerta, verifica o contexto e aciona a equipe responsável quando necessário.' },
  { name: 'Triagem', category: 'Operações de SOC', aliases: ['classificação', 'prioridade', 'validar'],
    meaning: 'Primeira avaliação para entender se um alerta faz sentido, estimar a urgência e decidir para onde encaminhá-lo.',
    example: 'O exercício compara o aviso de transferência com o registro de login e com a janela de trabalho aprovada.' },
  { name: 'Tríade CIA', category: 'Fundamentos', aliases: ['confidencialidade', 'integridade', 'disponibilidade', 'CID'],
    meaning: 'Três objetivos de segurança: só pessoas autorizadas acessam a informação (confidencialidade), os dados se mantêm corretos (integridade) e o serviço funciona quando necessário (disponibilidade).',
    example: 'Alterações não autorizadas em ordens de pagamento afetam a integridade; uma interrupção temporária afeta a disponibilidade.',
    source: 'https://csrc.nist.gov/glossary/term/confidentiality_integrity_availability' },
]

export function glossaryPath(term?: string) {
  return term ? '/glossario?' + new URLSearchParams({ q: term }).toString() : '/glossario'
}

export function searchGlossary(query: string) {
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean)
  return glossary.filter(term => {
    const searchable = normalize([term.name, ...(term.aliases ?? [])].join(' '))
    return words.every(word => searchable.includes(word))
  })
}

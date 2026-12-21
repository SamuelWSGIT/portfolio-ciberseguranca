# Portfólio de cibersegurança | Samuel Almeida

Portfólio de **Blue Team e operações de SOC**. Minha base em suporte técnico inclui atendimento a usuários, estações de trabalho e dispositivos móveis. Estudo análise de incidentes, triagem e gestão de riscos na formação **Analista de SOC**, da Alura.

| Peça | O que mostra | Habilidades |
| --- | --- | --- |
| [Análise do incidente C&M Software](01-analise-incidente-cm/) | Relatório executivo, evidências públicas e recomendações priorizadas | Tríade CIA, MITRE ATT&CK, NIST CSF 2.0 |
| [Triagem SOC: cenário sintético](01-analise-incidente-cm/triagem-soc.md) | Validação, escalonamento e decisão de contenção | Análise de alertas e resposta a incidentes |

## Como ler

Materiais educacionais feitos com fontes públicas e dados fictícios, sem interação com sistemas de terceiros. O relatório diferencia alegações públicas, inferências e fatos não demonstrados. A imagem é um resumo visual próprio; o JSON pode ser importado no [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/).

## Executar localmente

Requer Node.js 22.12+.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

React, TypeScript, Vite, React Router e Markdown. Cada componente e página tem `index.tsx` e um CSS local. O HashRouter mantém as rotas funcionando ao recarregar em hospedagem estática, inclusive em subpastas do GitHub Pages. Para ativar Pages, selecione **GitHub Actions** como fonte nas configurações do repositório.

## Segurança e privacidade

Design estático, sem coleta de dados, chaves, analytics ou backend. Consulte [SECURITY.md](SECURITY.md) para os controles implementados e seus limites.

## Contato

[Perfil no GitHub](https://github.com/SamuelWSGIT).

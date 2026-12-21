# Segurança do portfólio

- **Menor superfície:** site estático, sem contas, formulários, APIs, cookies ou scripts de terceiros.
- **Markdown:** arquivos locais versionados; HTML bruto ignorado, links com protocolos limitados e imagens restritas a recursos autorizados.
- **CSP:** política local no HTML de produção para restringir scripts, estilos e recursos à própria origem. GitHub Pages não oferece configuração arbitrária de cabeçalhos; `frame-ancestors` requer cabeçalho HTTP e não é coberto por esta política.
- **Privacidade:** sem nomes de investigados, dados pessoais, credenciais ou evidências internas.
- **Dependências:** lockfile, instalação reproduzível, auditoria no CI e atualizações por Dependabot.
- **CI:** permissões mínimas para build; ações fixadas por SHA e escopos de Pages somente no job de publicação.
- **Relatos:** abra uma issue sem divulgar segredos ou dados sensíveis. Nenhum controle aqui constitui certificação ou garantia de segurança.

## Revisão antes de publicar

Confirme que a bio e a seção de decisões refletem a sua experiência, que os links funcionam e que não há dados pessoais nas imagens.

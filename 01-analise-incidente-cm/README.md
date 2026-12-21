# Análise de um incidente real: o ataque à C&M Software

> Estudo educacional inspirado na atividade do curso **Cibersegurança: princípios, riscos e pensamento de segurança**, da Alura. Análise independente com fontes públicas, sem acesso a sistemas ou evidências privadas.

## Resumo executivo

Segundo informações públicas de julho de 2025, um incidente na C&M Software, prestadora de conectividade para instituições financeiras, resultou em transferências Pix não autorizadas. A hipótese policial divulgada envolvia uso indevido de credenciais legítimas; o desenho dos controles internos não é público. A prioridade é separar login de autorização financeira e detectar transações fora do perfil antes que o prejuízo se amplie.

## Contexto

O estudo examina o incidente sob a ótica de um SOC: impacto, evidências para triagem e decisões que reduziriam a exposição. As fontes registram o que era conhecido à época; não estabelecem responsabilidade individual nem encerramento da investigação.

## Linha do tempo

| Quando | Evento reportado |
| --- | --- |
| Antes de julho de 2025 | Segundo as investigações divulgadas, houve abordagem a um funcionário. A data exata não foi estabelecida nas fontes usadas. |
| 1º de julho | Transferências não autorizadas foram reportadas no contexto do incidente. |
| 2 de julho | O desligamento da estrutura da C&M do sistema de pagamentos foi divulgado como medida de contenção, com interrupções relatadas em algumas instituições. |
| 3 de julho | A Polícia Civil efetuou uma prisão relacionada à investigação, divulgada no dia seguinte. |

## Achados

### Ativos e propriedades afetados

**Integridade:** ordens de pagamento e saldos sofreram movimentações não autorizadas. **Disponibilidade:** a contenção impactou temporariamente a conectividade de participantes. **Confidencialidade:** o uso indevido de credenciais indica exposição de material de autenticação, mas não comprova vazamento amplo de dados de clientes.

### Agente de ameaça e motivação

As reportagens apontam suspeita de fraude financeira e participação interna no fornecimento de acesso. **Ganho financeiro** é a motivação inferida. Não há base, nas fontes usadas, para atribuição a um grupo específico.

### Como aconteceu

O mapeamento defensivo associa a suposta aquisição de acesso a **T1650**, o uso de conta legítima a **T1078** e o desvio financeiro a **T1657**. São classificações analíticas, não uma cadeia técnica validada por logs.

![Resumo visual das três técnicas ATT&CK mapeadas](attack-matriz.png)

### O que falhou

Uma credencial válida pode comprovar identidade sem demonstrar que uma operação é legítima. O caso aponta a necessidade de validar autorização e contexto da transação independentemente do login. As fontes não identificam um CVE explorado nem permitem concluir quais barreiras existiam ou como foram contornadas.

## Recomendações

1. **Proteger:** exigir aprovação independente para operações de alto risco, com autorização de curta duração. Reduz o dano mesmo se uma conta for comprometida.
2. **Detectar:** correlacionar autenticação e anomalias transacionais no SOC, com revisão humana de alertas críticos. Encurta o tempo até a contenção.
3. **Governar:** formalizar responsabilidades de resposta e evidências compartilháveis entre prestador e instituições. Evita atraso entre detectar e agir.

O comitê executivo de riscos deveria aprovar o investimento, com propostas de Segurança e Operações de Pagamentos.

## Decisões e o que deu errado

O rascunho preparado com IA evitou tratar a ausência de CVE publicado como prova de ausência de vulnerabilidade. As referências públicas foram usadas para separar fatos reportados, hipóteses e lacunas. A validação final pelo autor permanece necessária.

## Minha extensão

A peça inclui um [roteiro de triagem SOC com cenário sintético](triagem-soc.md), que diferencia um alerta inicial de uma decisão de contenção.

## Referências

- Agência Brasil: [comunicação inicial e contenção](https://agenciabrasil.ebc.com.br/economia/noticia/2025-07/pf-investigara-ataque-hacker-empresa-que-atende-bancos) e [desdobramento da investigação](https://agenciabrasil.ebc.com.br/geral/noticia/2025-07/funcionario-que-deu-acesso-hackers-executarem-fraude-e-preso).
- MITRE ATT&CK: [T1650](https://attack.mitre.org/techniques/T1650/), [T1078](https://attack.mitre.org/techniques/T1078/) e [T1657](https://attack.mitre.org/techniques/T1657/).
- [NIST CSF 2.0, orientação em português](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1299.por.pdf).

# Roteiro de triagem SOC

> Exercício **sintético**. Não contém logs, limites, chaves ou infraestrutura da C&M.

| Etapa | Ação defensiva | Evidência esperada |
| --- | --- | --- |
| Validar | Correlacionar alerta transacional com autenticação e janela aprovada de trabalho. | Horário, identificador interno e referência ao alerta. |
| Classificar | Elevar prioridade quando houver movimentação não reconhecida e sessão atípica. | Evidências convergentes, impacto potencial e lacunas. |
| Escalar | Acionar responsáveis de Pagamentos e Resposta, via canal oficial. | Registro de incidente e responsável pela decisão. |
| Conter | Solicitar avaliação de bloqueio e revogação de sessão, sem decisão unilateral do analista. | Aprovação, ação registrada e acompanhamento. |

**Falso positivo a considerar:** processamento excepcional previamente aprovado. Confirmar por canal independente e preservar registros; não presumir fraude só pelo alerta. **Métrica:** tempo entre alerta, confirmação e contenção, com registro do responsável por cada etapa.

# Relatório de sabotagens E2E

Referência normal: 14 testes reportados como `passed`, incluindo quatro testes anotados com `test.fail()` que passam por falhar. Foram executadas cinco sabotagens temporárias. Após cada uma, `frontend/src` foi restaurado com `git restore`, o container `frontend` foi reiniciado e o `git status` ficou limpo antes do próximo experimento.

| Sabotagem | Arquivo alterado | Teste(s) que falharam | Detectada (sim/não) |
|---|---|---|---|
| J07: trocar a mensagem do catch de `Erro ao salvar usuário` para `Email cadastrado com falha` | `frontend/src/components/Users.tsx` | Nenhum resultado mudou; J07 continuou como falha esperada pela asserção exata. | Não |
| Remover a chamada `fetchUsers()` após salvar usuário | `frontend/src/components/Users.tsx` | J03 — a linha continuou com o nome antigo; J02 — usuário recém-criado não apareceu na lista. | Sim |
| Inverter a condição de `window.confirm` na exclusão de usuário | `frontend/src/components/Users.tsx` | J04 confirmar — usuário permaneceu; J04 cancelar — usuário foi removido. | Sim |
| Omitir `description` nos POST e PUT de categoria | `frontend/src/components/Categories.tsx` | Nenhum resultado mudou; J05 criação/edição continuaram como falhas esperadas em `getByLabel('Nome:')`, antes de enviar o formulário. | Não |
| Remover a mensagem de erro do catch de exclusão de categoria | `frontend/src/components/Categories.tsx` | J06 — não encontrou `Erro ao excluir categoria`. | Sim |

## Conclusão

As sabotagens de atualização da lista, confirmação de exclusão e mensagem de erro de J06 foram detectadas por J03/J02, J04 e J06, respectivamente.

Duas passaram despercebidas. J07 deveria distinguir a mensagem incorreta, mas já falha pela mensagem existente e está anotado com `test.fail()`, portanto outra mensagem errada não muda o resultado esperado. J05 deveria detectar a omissão da Descrição, mas os testes de criação e edição param antes do envio porque `getByLabel('Nome:')` não encontra o campo; RNF01 bloqueia a verificação do comportamento posterior.

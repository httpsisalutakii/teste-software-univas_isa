import { test, expect, unico, emailUnico } from './support/fixtures'

test.describe('J03 — Edição de usuário', () => {
  test('edita o nome do usuário e mantém a alteração após recarregar', async ({ page, dados }) => {
    const email = emailUnico('j03')
    const nomeAntigo = unico('J03 nome antigo')
    const nomeNovo = unico('J03 nome novo')
    await dados.criarUsuario({ name: nomeAntigo, email })

    await page.goto('/users')
    const linha = page.getByRole('row').filter({ hasText: email })
    await linha.getByRole('button', { name: 'Editar' }).click()
    await page.getByLabel('Nome:').fill(nomeNovo)
    await page.getByRole('button', { name: 'Atualizar' }).click()

    await expect(page.getByRole('button', { name: 'Atualizar' })).toBeHidden()
    await expect(linha).toContainText(nomeNovo)
    await expect(linha).not.toContainText(nomeAntigo)

    await page.reload()
    const linhaRecarregada = page.getByRole('row').filter({ hasText: email })
    await expect(linhaRecarregada).toContainText(nomeNovo)
    await expect(linhaRecarregada).not.toContainText(nomeAntigo)
  })
})

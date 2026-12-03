import { test, expect, unico, emailUnico } from './support/fixtures'

test.describe('J04 — Exclusão de usuário', () => {
  test('confirma a exclusão e o usuário continua ausente após recarregar', async ({ page, dados }) => {
    const email = emailUnico('j04-confirmar')
    await dados.criarUsuario({ name: unico('J04 excluir'), email })

    await page.goto('/users')
    const linha = page.getByRole('row').filter({ hasText: email })
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Tem certeza que deseja excluir este usuário?')
      await dialog.accept()
    })
    await linha.getByRole('button', { name: 'Excluir' }).click()
    await expect(linha).toHaveCount(0)

    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: email })).toHaveCount(0)
  })

  test('cancela a exclusão e o usuário permanece após recarregar', async ({ page, dados }) => {
    const email = emailUnico('j04-cancelar')
    await dados.criarUsuario({ name: unico('J04 manter'), email })

    await page.goto('/users')
    const linha = page.getByRole('row').filter({ hasText: email })
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Tem certeza que deseja excluir este usuário?')
      await dialog.dismiss()
    })
    await linha.getByRole('button', { name: 'Excluir' }).click()
    await expect(linha).toBeVisible()

    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: email })).toBeVisible()
  })
})

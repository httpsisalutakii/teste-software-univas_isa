import { test, expect, unico, emailUnico } from './support/fixtures'

test.describe('J06 — Categoria em uso', () => {
  test('recusa excluir categoria com tarefa e mantém a categoria após recarregar', async ({ page, dados }) => {
    const usuario = await dados.criarUsuario({ name: unico('J06 usuário'), email: emailUnico('j06') })
    const categoria = await dados.criarCategoria({ name: unico('J06 categoria') })
    await dados.criarTarefa({
      title: unico('J06 tarefa'),
      userId: usuario.id,
      categoryId: categoria.id
    })

    await page.goto('/categories')
    const linha = page.getByRole('row').filter({ hasText: categoria.name })
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Tem certeza que deseja excluir esta categoria?')
      await dialog.accept()
    })
    await linha.getByRole('button', { name: 'Excluir' }).click()

    await expect(page.getByText('Erro ao excluir categoria')).toBeVisible()
    await expect(linha).toBeVisible()
    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: categoria.name })).toBeVisible()
  })
})

import { test, expect, unico, emailUnico } from './support/fixtures'

async function campoPorRotulo(page: import('@playwright/test').Page, rotulo: string) {
  const campo = page.getByLabel(rotulo)
  await expect(campo, `RNF01: esperado campo associado ao rótulo ${rotulo}`).toHaveCount(1)
  return campo
}

test.describe('J08 — Tarefa concluída', () => {
  test('recusa mudar COMPLETED para PENDING, inclusive após recarregar', async ({ page, dados }) => {
    // Defeito RNF01: o campo Status não está associado ao rótulo.
    test.fail(true, 'Defeito RNF01: campo Status sem associação com seu rótulo.')
    const usuario = await dados.criarUsuario({ name: unico('J08 usuário'), email: emailUnico('j08') })
    const categoria = await dados.criarCategoria({ name: unico('J08 categoria') })
    const tarefa = await dados.criarTarefa({
      title: unico('J08 tarefa'),
      userId: usuario.id,
      categoryId: categoria.id,
      status: 'COMPLETED'
    })

    await page.goto('/tasks')
    const linha = page.getByRole('row').filter({ hasText: tarefa.title })
    await expect(linha).toContainText('COMPLETED')
    await linha.getByRole('button', { name: 'Editar' }).click()
    await (await campoPorRotulo(page, 'Status:')).selectOption('PENDING')
    await page.getByRole('button', { name: 'Atualizar' }).click()

    await expect(linha).not.toContainText('PENDING')
    await expect(linha).toContainText('COMPLETED')
    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: tarefa.title })).toContainText('COMPLETED')
    await expect(page.getByRole('row').filter({ hasText: tarefa.title })).not.toContainText('PENDING')
  })
})

import { test, expect, unico } from './support/fixtures'

async function campoPorRotulo(page: import('@playwright/test').Page, rotulo: string) {
  const campo = page.getByLabel(rotulo)
  await expect(campo, `RNF01: esperado campo associado ao rótulo ${rotulo}`).toHaveCount(1)
  return campo
}

test.describe('J05 — Cadastro, edição e exclusão de categoria', () => {
  test('cria categoria com Nome e Descrição e mantém os dados após recarregar', async ({ page, dados }) => {
    // Defeito RNF01: campos de categoria não estão associados aos rótulos.
    test.fail(true, 'Defeito RNF01: campo Nome sem associação com seu rótulo.')
    const nome = unico('J05 criar')
    const descricao = unico('J05 descrição')

    await page.goto('/categories')
    await page.getByRole('button', { name: 'Adicionar Categoria' }).click()
    await (await campoPorRotulo(page, 'Nome:')).fill(nome)
    await (await campoPorRotulo(page, 'Descrição:')).fill(descricao)
    await page.getByRole('button', { name: 'Criar' }).click()
    await dados.registrarCategoriaPorNome(nome)

    const linha = page.getByRole('row').filter({ hasText: nome })
    await expect(linha).toContainText(descricao)
    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: nome })).toContainText(descricao)
  })

  test('edita Nome e Descrição e mantém os novos valores após recarregar', async ({ page, dados }) => {
    // Defeito RNF01: campos de categoria não estão associados aos rótulos.
    test.fail(true, 'Defeito RNF01: campo Nome sem associação com seu rótulo.')
    const nomeAntigo = unico('J05 antes')
    const nomeNovo = unico('J05 depois')
    const descricaoNova = unico('J05 descrição editada')
    await dados.criarCategoria({ name: nomeAntigo, description: unico('J05 descrição inicial') })

    await page.goto('/categories')
    const linha = page.getByRole('row').filter({ hasText: nomeAntigo })
    await linha.getByRole('button', { name: 'Editar' }).click()
    await (await campoPorRotulo(page, 'Nome:')).fill(nomeNovo)
    await (await campoPorRotulo(page, 'Descrição:')).fill(descricaoNova)
    await page.getByRole('button', { name: 'Atualizar' }).click()

    await expect(page.getByRole('row').filter({ hasText: nomeNovo })).toContainText(descricaoNova)
    await expect(page.getByRole('row').filter({ hasText: nomeAntigo })).toHaveCount(0)
    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: nomeNovo })).toContainText(descricaoNova)
    await expect(page.getByRole('row').filter({ hasText: nomeAntigo })).toHaveCount(0)
  })

  test('confirma exclusão de categoria sem tarefas e verifica persistência', async ({ page, dados }) => {
    const nome = unico('J05 excluir')
    await dados.criarCategoria({ name: nome, description: unico('J05 descrição excluir') })

    await page.goto('/categories')
    const linha = page.getByRole('row').filter({ hasText: nome })
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Tem certeza que deseja excluir esta categoria?')
      await dialog.accept()
    })
    await linha.getByRole('button', { name: 'Excluir' }).click()
    await expect(linha).toHaveCount(0)
    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: nome })).toHaveCount(0)
  })

  test('cancela exclusão de categoria e verifica sua permanência', async ({ page, dados }) => {
    const nome = unico('J05 manter')
    const descricao = unico('J05 descrição manter')
    await dados.criarCategoria({ name: nome, description: descricao })

    await page.goto('/categories')
    const linha = page.getByRole('row').filter({ hasText: nome })
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Tem certeza que deseja excluir esta categoria?')
      await dialog.dismiss()
    })
    await linha.getByRole('button', { name: 'Excluir' }).click()
    await expect(linha).toContainText(descricao)
    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: nome })).toContainText(descricao)
  })
})

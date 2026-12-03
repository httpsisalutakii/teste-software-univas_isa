import { test, expect, unico, emailUnico } from './support/fixtures'

test.describe('J07 — Email já cadastrado', () => {
  test('exige a mensagem exata e mantém o formulário com os dados digitados', async ({ page, dados }) => {
    // Defeito RF09: a tela exibe “Erro ao salvar usuário” em vez de “Email já cadastrado”.
    test.fail()
    const email = emailUnico('j07')
    await dados.criarUsuario({ name: unico('J07 existente'), email })
    const nomeTentativa = unico('J07 tentativa')

    await page.goto('/users')
    await page.getByRole('button', { name: 'Adicionar Usuário' }).click()
    await page.getByLabel('Nome:').fill(nomeTentativa)
    await page.getByLabel('Email:').fill(email)
    await page.getByRole('button', { name: 'Criar' }).click()

    await expect(page.getByText('Email já cadastrado', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Criar' })).toBeVisible()
    await expect(page.getByLabel('Nome:')).toHaveValue(nomeTentativa)
    await expect(page.getByLabel('Email:')).toHaveValue(email)

    await page.reload()
    await expect(page.getByRole('row').filter({ hasText: email })).toHaveCount(1)
  })
})

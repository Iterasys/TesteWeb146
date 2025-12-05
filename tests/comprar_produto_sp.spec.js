import { test, expect } from '@playwright/test'

test('Comprar Produto - Script Criado Manualmente', async ({ page }) => {
    await page.goto('https://www.saucedemo.com')      // abre o site
    // Confirma que o botão Login está visivel
    // Página Inicial
    await expect(page.locator('[data-test="login-button"]')).toBeVisible()
    await page.locator('#user-name').click()
    await page.locator('#user-name').fill('standard_user')
    await page.locator('[name="password"]').click()
    await page.locator('[name="password"]').fill('secret_sauce')
    await page.locator('[data-test="login-button"]').click()

    // Página de Produtos
    await expect(page.locator('.title')).toHaveText('Products')




})
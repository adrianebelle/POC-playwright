import {test, expect, Page} from '@playwright/test'


test.describe('POC Nível 1: Teste de login no Sauce Demo', () => {
    test('Deve logar com sucesso usando credenciais válidas', async ({page}) => {
        await page.goto('https://www.saucedemo.com')
    })
})
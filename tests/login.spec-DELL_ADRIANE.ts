import { test, expect } from '@playwright/test'
import { LoginPage } from '../support/pages/loginPage'


test.describe('POC Nível 1: Teste de login no Sauce Demo', () => {

    let loginPage: LoginPage // declara a variável LoginPage para ser usada em todos os testes

    test.beforeEach(async ({ page }) => { //Antes de cada teste, navegue pela URL base
        //inicializa o Page Object e navega para a URL
        loginPage = new LoginPage(page)
        await loginPage.navegarLogin()
    })

    test('Deve acessar a página com sucesso ', async ({ page }) => {
        await expect(page).toHaveTitle('Swag Labs')
    })

    test('Logar com sucesso usando credenciais válidas', async ({ page }) => {
        await loginPage.realizarLogin('standard_user', 'secret_sauce')
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await expect(page.getByText('Products')).toBeVisible()
    })

    test('Logar sem preencher os campos usuário e password', async ({ page }) => {
        await loginPage.realizarLogin('', '')
        await loginPage.validarMensagemErro('Epic sadface: Username is required')
    })

    test('Logar preenchendo o campo usuário com valor inválido', async ({ page }) => {
        await loginPage.realizarLogin('teste', 'secret_sauce')
        await loginPage.validarMensagemErro('Epic sadface: Username and password do not match any user in this service')
    })

    test('Logar preenchendo o campo usuário com usuário bloqueado', async ({ page }) => {
        await loginPage.realizarLogin('locked_out_user', 'secret_sauce')
        await loginPage.validarMensagemErro('Epic sadface: Sorry, this user has been locked out.')
    })

})
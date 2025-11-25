import { test, expect, Page, BrowserContext } from '@playwright/test'
import { ProductPage } from '../support/pages/productPage'
import { LoginPage } from '../support/pages/loginPage'

//rodar os testes um após o outro, mantendo a mesma página e sessão
test.describe.configure({ mode: 'serial' })

test.describe('Testar a compra de um produto no soucedemo', () => {
    // Variáveis de estado (Globalmente visíveis)
     
    let page: Page
    let context: BrowserContext //BrowserContext para construir o ambiente de teste (a sessão) ou janela de navegaçao, já que estou usando beforeAll
    let loginPage: LoginPage
    let productPage: ProductPage
    // Constantes de produto e preço
    const produto = 'Sauce Labs Backpack'
    const precoProduto = '$29.99'

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext() //aplica configurações que afetam a sessão inteira
        page = await context.newPage() //cria o Page (a aba) a partir desse ambiente configurado(BrowserContext).
        //Inicialização das variáveis
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)

        // Ação de Login
        await loginPage.navegarLogin()
        await loginPage.realizarLogin('standard_user', 'secret_sauce')

        // Validação de Pré-condição
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await expect(page.getByText('Products')).toBeVisible()
    })

    test('Deve selecionar o produto', async () => {

        // 1. Ação: Passado o nome do produto como string
        await productPage.selecionarProduto(produto)
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4')
        await expect(page.getByText(produto)).toBeVisible()
        await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(precoProduto)
    })

    test('Deve adicionar o produto ao carrinho', async () => {
        await productPage.adicionarProdutoAoCarrinho()
    })

    test('conferir se o produto está no carrinho', async () => {
        await productPage.clicarNoCarrinho()
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
        await expect(page.getByText('Your Cart')).toBeVisible()
        await expect(page.getByText(produto)).toBeVisible()
        await expect(page.locator('#shopping_cart_container')).toContainText('1')
    })

    test('Deve fazer o checkout', async () => {
        await productPage.checkout()
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
        await expect(page.getByText('Checkout: Your Information')).toBeVisible()
    })

    test('preencher informações do checkout', async () => {
        await productPage.preencherInfoCheckout('Ana', 'Almeida', '49044-163')
        await productPage.clicarBotaoContinue()
    })

    test('Finalizar a compra', async () => {
        await productPage.finishBuy()
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html')
        await expect(page.getByText('Thank you for your order!')).toBeVisible()
    })

    test('Voltar para página inicial', async () => {
        await productPage.backHome()
        await expect(page.getByText(produto)).toBeVisible()
    })

    test('Remover produto do carrinho de compras', async () => {
        await productPage.selecionarProduto(produto)
        await productPage.adicionarProdutoAoCarrinho()
        await expect(page.locator('#shopping_cart_container')).toContainText('1')
        await productPage.clicarBotaoRemover()
        await expect(page.locator('#shopping_cart_container')).toContainText('')
        await expect(page.getByText('Add to cart')).toBeVisible()
    })
})
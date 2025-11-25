import { Page, Locator, expect } from "@playwright/test"

export class ProductPage {
    readonly page: Page

    readonly addToCartButton: Locator
    readonly checkoutButton: Locator
    readonly continueButton: Locator
    readonly shoppingCartIcon: Locator
    readonly firstName: Locator
    readonly lastName: Locator
    readonly zipCode: Locator
    readonly finishButton: Locator
    readonly backHomeButton: Locator
    readonly removeButton: Locator

    constructor(page: Page) {
        this.page = page

        // Locators de Checkout/Navegação
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' })
        this.checkoutButton = page.locator('[data-test="checkout"]')
        this.continueButton = page.locator('[data-test="continue"]' )
        this.removeButton = page.locator('[data-test="remove"]')
        this.finishButton = page.getByRole('button', { name: 'Finish' })
        this.backHomeButton = page.getByRole('button', { name: 'Back Home'})
        this.shoppingCartIcon = page.locator('[data-test="shopping-cart-link"]')

        // Locators de Formulário
        this.firstName = page.getByPlaceholder('First Name')
        this.lastName = page.getByPlaceholder('Last Name')
        this.zipCode = page.getByPlaceholder('Zip/Postal Code')
    }

    async selecionarProduto(nomeProduto: string) {
        const produto = this.page.getByText(nomeProduto)
        await produto.click()
    }

    async adicionarProdutoAoCarrinho() {
        await this.addToCartButton.click()
    }

    async clicarNoCarrinho() {
        await this.shoppingCartIcon.click()
    }

    async checkout() {
        await this.checkoutButton.click()
    }

    async preencherInfoCheckout(firstName: string, lastName: string, zipCode: string) {
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName)
        await this.zipCode.fill(zipCode)
    }

    async clicarBotaoContinue() {
        await this.continueButton.click()
    }

    async finishBuy() {
        await this.finishButton.click()
    }

    async backHome() {
        await this.backHomeButton.click()
    }

    async clicarBotaoRemover() {
        await this.removeButton.click()
    }
}

import { Page, Locator, expect } from "@playwright/test"

export class LoginPage {
    readonly page: Page //declara que a variável page é uma instância da página do navegador do Playwright (Page)

    readonly usernameField: Locator //Locator é um tipo específico do Playwright que representa o objeto que o Playwright usa para interagir com o elemento na página
    readonly passwordField: Locator
    readonly loginButton: Locator
    readonly errorMessage: Locator

    readonly url = 'https://www.saucedemo.com/'

    /**
 * Construtor: Recebe a instância do navegador ({ page }) do Playwright
 * e a armazena (this.page) para que a classe possa interagir com a página.
 */
    constructor(page: Page) { 
        this.page = page //guarda a página real do navegador (objeto page) para que todos os métodos do seu Page Object possam usá-la.
        //inicializa os seletores
        this.usernameField = page.getByPlaceholder('Username')
        this.passwordField = page.getByPlaceholder('Password')
        this.loginButton = page.getByRole('button', { name: 'Login' })
        this.errorMessage = page.locator('[data-test="error"]') //seletor para mensagem de erro
    }

    // Método para navegar para a página
    async navegarLogin() {
        await this.page.goto(this.url)
    }

    //Método principal para realizar a ação do login
    async realizarLogin(username: string, password: string) {
        //preenche os campos
        await this.usernameField.fill(username)
        await this.passwordField.fill(password)

        //clica no botão
        await this.loginButton.click()
    }

    async validarMensagemErro(mensagemEsperada: string) {
        // Verifica se a mensagem de erro está visível e contém o texto esperado
        await expect(this.errorMessage).toBeVisible()
        await expect(this.errorMessage).toContainText(mensagemEsperada)
    }
}


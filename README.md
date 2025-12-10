# POC-playwright
Esse projeto é uma POC (Proof of Concept) de automação de testes E2E criada para aprofundar meu conhecimento e prática, usando a ferramenta playwright.

## 🚀 Tecnologias Utilizadas
- **Playwright** - Framework de automação de testes E2E
- **TypeScript** - Linguagem de programação
- **Node.js** - Ambiente de execução
- **Yarn** - Gerenciador de pacotes
## 📁 Estrutura do Projeto

## Arquitetura
O projeto utiliza o padrão **Page Object Model (POM)** para organização e manutenibilidade dos testes:
- **LoginPage.ts**: Encapsula elementos e ações da página de login
- **ProductPage.ts**: Encapsula elementos e ações das páginas de produtos, carrinho e checkout

## ✅ Cenários de Teste Implementados
### Login (`login.spec.ts`)
- Acessar a página com sucesso
- Login com credenciais válidas
- Validação de campos obrigatórios
- Login com credenciais inválidas
- Tentativa de login com usuário bloqueado

### Fluxo de Compra (`products.spec.ts`)
- Seleção de produto
- Adicionar produto ao carrinho
- Verificar produto no carrinho
- Realizar checkout
- Preencher informações de entrega
- Finalizar compra
- Retornar à página inicial
- Remover produto do carrinho

# Instalar dependências
    Executar **yarn install**

# Executar todos os testes
    **yarn test**

## 📌 Principais Conceitos Aplicados
- **Page Object Model (POM)**: Separação de responsabilidades entre páginas e testes
- **Locators**: Utilização de seletores robustos para interação com elementos
- **Assertions**: Validações com `expect` do Playwright
- **beforeEach/beforeAll**: Configuração de pré-condições dos testes
- **Serial Mode**: Execução sequencial de testes mantendo o estado da sessão
- **BrowserContext**: Gerenciamento de contexto e sessões de navegação
## 👤 Autor
**Adriane Belle**
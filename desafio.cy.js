describe('Cadastro de usuário', () => {

  it('Deve cadastrar um novo usuário', () => {

    cy.visit('https://front.serverest.dev/cadastrarusuarios')

    cy.get('[data-testid="nome"]').type('Eduardo Teste')

    cy.get('[data-testid="email"]').type(
      `eduardoteste@gmail.com`
    )

    cy.get('[data-testid="password"]').type('12345678@')

    cy.get('[data-testid="cadastrar"]').click()

    cy.contains('Cadastro realizado com sucesso')
      .should('be.visible')

  })


})



describe('Login', () => {

  it('Deve realizar login com sucesso', () => {

    cy.visit('https://front.serverest.dev/login')

    cy.get('[data-testid="email"]')
      .type('eduardoteste@gmail.com')

    cy.get('[data-testid="senha"]')
      .type('12345678@')

    cy.get('[data-testid="entrar"]')
      .click()

    cy.url().should('include', 'home')

  })

})


describe('Carrinho', () => {

  it('Deve adicionar produto ao carrinho', () => {

    cy.visit('https://front.serverest.dev/login')

    cy.get('[data-testid="email"]')
      .type('eduardoteste@gmail.com')

    cy.get('[data-testid="senha"]')
      .type('12345678@')

    cy.get('[data-testid="entrar"]')
      .click()

    cy.contains('Adicionar a lista')
      .first()
      .click()

    cy.get('[data-testid="carrinho"]').click()

    cy.contains('Lista de Compras')
      .should('be.visible')

  })

})
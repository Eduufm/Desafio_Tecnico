describe('Fluxo de Login', () => {

  it('Deve cadastrar e logar', () => {

    const email = `eduardo${Date.now()}@teste.com`

    cy.request({
      method: 'POST',
      url: 'https://serverest.dev/usuarios',
      body: {
        nome: 'Eduardo',
        email,
        password: '123456',
        administrador: 'true'
      }
    })

    cy.request({
      method: 'POST',
      url: 'https://serverest.dev/login',
      body: {
        email,
        password: '123456'
      }
    }).then((response) => {

      expect(response.status).to.equal(200)
      expect(response.body.authorization).to.exist

    })

  })

})



describe('Cadastro de Usuário API', () => {

  it('Deve cadastrar um novo usuário', () => {

    const timestamp = Date.now()

    cy.request({
      method: 'POST',
      url: 'https://serverest.dev/usuarios',
      body: {
        nome: 'Eduardo QA',
        email: `eduardo${timestamp}@teste.com`,
        password: '123456',
        administrador: 'true'
      }
    }).then((response) => {

      expect(response.status).to.equal(201)
      expect(response.body.message)
        .to.equal('Cadastro realizado com sucesso')

      expect(response.body._id).to.exist

    })

  })

})


describe('Consulta de Usuários API', () => {

  it('Deve listar usuários cadastrados', () => {

    cy.request({
      method: 'GET',
      url: 'https://serverest.dev/usuarios'
    }).then((response) => {

      expect(response.status).to.equal(200)

      expect(response.body).to.have.property('quantidade')

      expect(response.body.usuarios)
        .to.be.an('array')

      expect(response.body.usuarios.length)
        .to.be.greaterThan(0)

    })

  })

})
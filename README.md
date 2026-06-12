# Automação de Testes com Cypress

Este repositório contém exemplos de automação de testes utilizando Cypress:

- Testes E2E (End-to-End)
- Testes de API

## Pré-requisitos

Antes de executar os testes, é necessário ter instalado:

- Node.js
- npm (instalado junto com o Node.js)

Download do Node.js:

https://nodejs.org

---

## Instalação do Cypress

1. Crie uma pasta para o projeto:

```bash
mkdir automacao-cypress
cd automacao-cypress
```

2. Inicialize o projeto:

```bash
npm init -y
```

3. Instale o Cypress:

```bash
npm install cypress 
```

4. Abra o Cypress pela primeira vez para gerar a estrutura padrão:

```bash
npx cypress open
```

---

## Estrutura do Projeto

Após a criação da estrutura do Cypress, copie os arquivos deste repositório para a pasta:

```text
cypress/
└── e2e/
    ├── teste-e2e.cy.js
    └── teste-api.cy.js
```

---

## Executando os Testes

### Modo Visual

```bash
npx cypress open
```

Selecione o arquivo de teste desejado e execute.

Executar todos os testes:

```bash
npx cypress run
```

Executar apenas o teste de API:

```bash
npx cypress run --spec "cypress/e2e/teste-api.cy.js"
```

Executar apenas o teste E2E:

```bash
npx cypress run --spec "cypress/e2e/teste-e2e.cy.js"
```

---

## Tecnologias Utilizadas

- JavaScript
- Cypress
- Node.js

---

## Cenários Automatizados

### Testes E2E

- Login com sucesso
- Cadastro de usuário
- Adição de produto no carrinho

### Testes de API

- Login via API
- Cadastro de usuário via API
- Consulta de usuários via API

---

## Autor

Eduardo Figueiredo

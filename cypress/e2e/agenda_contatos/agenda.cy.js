/// <reference types="cypress" />

describe('Testes para a pagina do cadastro de contato', () => {
    beforeEach( () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir as informações de cadastro do contato', () => {
        cy.get('input[type="text"]').type('Gu1lh3rm3 B. M3l0')
        cy.get('input[type="email"]').type('mgb.3b4c@gma1l.c0m')
        cy.get('input[type="tel"]').type('+55 11 94002-8922')
        cy.get('button[type="submit"]').click()
    })

    it('Deve alterar as informações do contato', () => {
        cy.get(':nth-child(5) > .sc-gueYoa > .edit').click()
        cy.get('input[type="text"]').clear()
        cy.get('input[type="text"]').type('Guilherme B. Melo')
        cy.get('input[type="email"]').clear()
        cy.get('input[type="email"]').type('gbm.ebac@gmail.com')
        cy.get('input[type="tel"]').clear()
        cy.get('input[type="tel"]').type('+55 11 94002-8922')
        cy.get('.alterar').click()
    })

    it('Deve exlcuir o contato', () => {
        cy.get(':nth-child(5) > .sc-gueYoa > .delete').click()
    })
})
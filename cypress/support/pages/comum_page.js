/// <reference types="cypress" />

export default{
    acessarCadatroUsuario() {
        cy.visit('/')
            .get('#top_header')
        
            cy.get('.fa-lock')
                .click()
    }
}
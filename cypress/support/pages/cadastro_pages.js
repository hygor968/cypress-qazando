import { should } from "chai"

<reference types="cypress" />

export default{
    clicarCadatrar() {
      cy.get('#btnRegister')
        
            cy.get('.fa-lock')
                .click()
    },

    validarMesagemErro() {
        cy.get('.errorlabel')
            .then((element) => {
                expect(element).to.be.visible
                expect(element.text()).eq('O campo nome deve ser preenchido')
            }
        )
    },

    validarMesagemErro(mensagem) {
        cy.get('.errolabel')
            .should('be.visible')
            .should('have.text', mensagem)
    },

    preencheNome(nome) {
        cy.get('#user')
            .type(nome)
    },

     preencheEmail(email) {
        cy.get('#email')
            .type(email)
    },

    preencheSenha(senha) {
        cy.get('#password')
            .type(senha)

},
    validarMesagemSucesso(nome) {
        cy.get('#swal2-title')
            .should('be.visible')
            .should('have.text', 'caatro realizado')
        
        cy.get('#swal2-html-container')
            .should('be.visible')
            .should('have.text', 'bem-vindo $(nome)')
            
    }
}    
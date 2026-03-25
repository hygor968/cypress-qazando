import comum_page from "../support/pages/comum_page"
import cadastro_pages from "../support/pages/cadastro_pages"
import { faker, Faker } from "@faker-js/faker"

describe('Cadastro de usuário', () =>{

    beforeEach('Acessar cadatro de usuário', () =>{
        comum_page.acessarCadatroUsuario()

    })

    it('Campo nome vazio', () =>{
        cadastro_pages.acessarCadatroUsuario()
        cadastro_pages.validarMesagemErro()
        
    })

     it('Campo email vazio', () =>{
        cadastro_pages.preencheNome(faker.name.fullName())
        cadastro_pages.clicarCadatrar()
        cadastro_pages.validarMesagemErro('o campo e-mail deve ser prenchido corretamente ')
        
    })

     it('Campo email inválido', () =>{
        cadastro_pages.preencheNome(faker.name.fullName())
        cadastro_pages.preencheEmail(faker.name.firstName)
        cadastro_pages.clicarCadatrar()
        cadastro_pages.validarMesagemErro('o campo e-mail deve ser prenchido corretamente ')
        
    })

     it('Campo senha vazio', () =>{
        cadastro_pages.preencheNome(faker.name.fullName())
        cadastro_pages.preencheEmail(faker.internet.email)
        cadastro_pages.clicarCadatrar()
        cadastro_pages.validarMesagemErro('o campo senha deve ter pelo menos 6 dígitos')
        
    })

     it('Campo senha inválido', () =>{
        cadastro_pages.preencheNome(faker.name.fullName())
        cadastro_pages.preencheEmail(faker.internet.email)
        cadastro_pages.preencheSenha('123')
        cadastro_pages.clicarCadatrar()
        cadastro_pages.validarMesagemErro('o campo senha deve ter pelo menos 6 dígitos')
        
    })

     it('Cadastro com sucesso', async () =>{
        const name = await faker.fullName()

        cadastro_pages.preencheNome(faker.name.fullName())
        cadastro_pages.preencheEmail(faker.internet.email)
        cadastro_pages.preencheSenha('123')
        cadastro_pages.clicarCadatrar()
        cadastro_pages.validarMesagemSucesso(name)
        
    })
})
<reference types="cypress" />

describe('Testes E2E: Agenda de Contatos EBAC', () => {
    const URL_BASE = 'https://ebac-agenda-contatos-tan.vercel.app/';

    const novoContato = {
        nome: 'Cypress E2E Teste',
        email: 'cypress.teste@ebac.com.br',
        telefone: '11987654321'
    };

    const contatoAlterado = {
        nome: 'Cypress E2E ALTERADO',
        email: 'alterado@teste.com',
        telefone: '22333344444'
    };

    beforeEach(() => {
        cy.visit(URL_BASE);
    });

    const getUltimoContato = () => {
        return cy.get('.contato').last();
    };

    it('Deve incluir um novo contato na agenda', () => {
        cy.get('input[placeholder="Nome"]').type(novoContato.nome);
        cy.get('input[placeholder="E-mail"]').type(novoContato.email);
        cy.get('input[placeholder="Telefone"]').type(novoContato.telefone);

        cy.get('.adicionar').click();

        getUltimoContato().should('be.visible').within(() => {
            cy.get('input').eq(0).should('have.value', novoContato.nome);
            cy.get('input').eq(1).should('have.value', novoContato.email);
            cy.get('input').eq(2).should('have.value', novoContato.telefone);
        });
    });

    it('Deve alterar os dados do contato recém-incluído', () => {

        getUltimoContato().find('.editar').click();

        getUltimoContato().within(() => {
            cy.get('input').eq(0).clear().type(contatoAlterado.nome);
            cy.get('input').eq(1).clear().type(contatoAlterado.email);
            cy.get('input').eq(2).clear().type(contatoAlterado.telefone);

            cy.get('.salvar').click();
        });

        getUltimoContato().should('be.visible').within(() => {
            cy.get('input').eq(0).should('have.value', contatoAlterado.nome);
            cy.get('input').eq(1).should('have.value', contatoAlterado.email);
            cy.get('input').eq(2).should('have.value', contatoAlterado.telefone);
        });
    });

    it('Deve remover o contato alterado da agenda', () => {

        cy.get('.contato').its('length').as('linhasAntes');

        getUltimoContato().find('.remover').click();

        cy.get('.contato').its('length').then((linhasDepois) => {
            cy.get('@linhasAntes').then(linhasAntes => {
                expect(linhasDepois).to.be.lt(linhasAntes);
            });
        });

        cy.contains(contatoAlterado.nome).should('not.exist');
    });
});
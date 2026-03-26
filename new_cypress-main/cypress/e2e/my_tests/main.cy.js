describe('НАЗВАНИЕ_ГРУППЫ_ТЕСТОВ', function () {
    it('НАЗВАНИЕ_ТЕСТ', function () {
        cy.visit('https://stepik.org/');
        cy.wait(5000);
        cy.get('.woof-message__button').click();
        cy.get('.search-form__input').type('Прогрраммирование на Python Bioinformatics Institute');
        cy.get('.button_with-loader').click();
        cy.get('[data-preset-name="free"]').click();
        cy.wait(5000);
        cy.get('#ember1340 > .catalog-rich-card__link-wrapper').click();
    })
}) 
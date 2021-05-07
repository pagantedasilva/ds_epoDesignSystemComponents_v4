/// <reference types="cypress"/>

describe("Datepicker component", () => {

    it('contains datepicker', () => {
        cy.visit('http://localhost:65158/iframe.html?id=form-datepicker--info&viewMode=story');
        cy.contains('Datepicker');
    });

    it('check a11y errors', () => {
        cy.injectAxe();
        cy.checkA11y();
    });
});
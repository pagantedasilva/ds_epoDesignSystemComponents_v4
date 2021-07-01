/// <reference types="cypress"/>

describe("Input component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=form-input--info&args=&viewMode=story');
    });
    // it('type in the input field', () => {
    //     cy.get('#id-input').type('Hello, World');
    //     cy.checkA11y();
    // });

    it('check for a11y errors on forms with icons', () => {
        cy.checkPageA11y('iframe.html?id=form-input--icons&args=&viewMode=story');
    });

    it('check for a11y errors on forms with numbers', () => {
        cy.checkPageA11y('iframe.html?id=form-input--number&args=&viewMode=story');
    });

    it('check for a11y errors on forms with passwords', () => {
        cy.checkPageA11y('iframe.html?id=form-input--password&args=&viewMode=story');
    });

    it('check for a11y errors on forms with colors', () => {
        cy.checkPageA11y('iframe.html?id=form-input--color&args=&viewMode=story');
    });
});
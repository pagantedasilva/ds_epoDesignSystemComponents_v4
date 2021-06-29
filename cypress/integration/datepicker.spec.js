/// <reference types="cypress"/>

describe("Datepicker component", () => {
    it('check for a11y errors with default form', () => {
        cy.checkPageA11y('iframe.html?id=form-datepicker--info&viewMode=story');
    });

    it('check for a11y errors with disabled form', () => {
        cy.checkPageA11y('iframe.html?id=form-datepicker--disabled&args=&viewMode=story');
    });

    it('check for a11y errors with error form', () => {
        cy.checkPageA11y('iframe.html?id=form-datepicker--error&args=&viewMode=story');
    });

    it('check for a11y errors with positive form', () => {
        cy.checkPageA11y('iframe.html?id=form-datepicker--positive&args=&viewMode=story');
    });

    it('check for a11y errors with clearable form', () => {
        cy.checkPageA11y('iframe.html?id=form-datepicker--clearable&args=&viewMode=story');
    });
});
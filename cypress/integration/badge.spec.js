/// <reference types="cypress"/>

describe("Badge component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=information-badge--info&args=&viewMode=story');
    });

    it('contains the badge', () => {
        cy.contains('50');
    });

    it('check for a11y errors on the themes page', () => {
        cy.checkPageA11y('iframe.html?id=information-badge--themes&args=&viewMode=story');
    });

    it('contains the themes badge', () => {
        cy.contains('5');
        cy.contains('20');
        cy.contains('400');
        cy.contains('5000');
    });
});
/// <reference types="cypress"/>

describe("Link component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=navigation-link--info&args=&viewMode=story');
    });

    it('check for a11y errors with icons', () => {
        cy.checkPageA11y('iframe.html?id=navigation-link--icons&args=&viewMode=story');
    });
});
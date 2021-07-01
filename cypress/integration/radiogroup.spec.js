/// <reference types="cypress"/>

describe("Radio component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=form-radiogroup--info&args=&viewMode=story');
    });

    it('check for a11y errors on forms with custom descriptions', () => {
        cy.checkPageA11y('iframe.html?id=form-radiogroup--custom-descriptions&args=&viewMode=story');
    });

    it('check for a11y errors on forms with vertical alignment', () => {
        cy.checkPageA11y('iframe.html?id=form-radiogroup--vertical&args=&viewMode=story');
    });

    it('check for a11y errors on forms with horizontal alignment', () => {
        cy.checkPageA11y('iframe.html?id=form-radiogroup--horizontal&args=&viewMode=story');
    });
});
/// <reference types="cypress"/>

describe("Dropdown component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=form-dropdown--info&args=&viewMode=story');
    });

    it('check for a11y errors with multi-select form', () => {
        cy.checkPageA11y('iframe.html?id=form-dropdown--preset-multi&args=&viewMode=story');
    });

    it('check for a11y errors with multi-select form with tags', () => {
        cy.checkPageA11y('iframe.html?id=form-dropdown--preset-multi-tags&args=&viewMode=story');
    });

    it('check for a11y errors with form items after depending on label', () => {
        cy.checkPageA11y('iframe.html?id=form-dropdown--item-after-depending-on-label-info&args=&viewMode=story');
    });

    it('check for a11y errors with form variants', () => {
        cy.checkPageA11y('iframe.html?id=form-dropdown--variants&args=&viewMode=story');
    });
});
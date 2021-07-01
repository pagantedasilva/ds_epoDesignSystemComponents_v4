/// <reference types="cypress"/>

describe("Checkbox component", () => {
    it('check for a11y errors with horizontal layout', () => {
        cy.checkPageA11y('iframe.html?id=form-checkbox--horizontal-layout&args=&viewMode=story');
    });

    it('check for a11y errors with icons', () => {
        cy.checkPageA11y('iframe.html?id=form-checkbox--custom-with-icons&args=&viewMode=story');
    });

    it('check for a11y errors with nested group', () => {
        cy.checkPageA11y('iframe.html?id=form-checkbox--nested-group-layout&args=&viewMode=story');
    });
});
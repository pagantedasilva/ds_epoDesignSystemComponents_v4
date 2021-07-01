/// <reference types="cypress"/>

describe("Button-group component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=basics-buttongroup--variants&args=&viewMode=story');
    });

    it('check for a11y errors on different types of buttons with icons', () => {
        cy.checkPageA11y('iframe.html?id=basics-buttongroup--icon&args=&viewMode=story');
    });

    it('check for a11y errors on different buttons with tooltip', () => {
        cy.checkPageA11y('iframe.html?id=basics-buttongroup--tooltips&args=&viewMode=story');
    });

    it('check for a11y errors on different buttons with different sizes', () => {
        cy.checkPageA11y('iframe.html?id=basics-buttongroup--size&args=&viewMode=story');
    });

    it('check for a11y errors on different buttons with checkbox', () => {
        cy.checkPageA11y('iframe.html?id=basics-buttongroup--checkbox&args=&viewMode=story');
    });

    it('check for a11y errors on different buttons with dropdown', () => {
        cy.checkPageA11y('iframe.html?id=form-input--info&args=&viewMode=story');
    });
});
/// <reference types="cypress"/>

describe("Slider component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=form-slider--default&args=&viewMode=story');
    });

    it('check for a11y errors on the default page on disabled mode', () => {
        cy.checkPageA11y('iframe.html?id=form-slider--default-disabled&args=&viewMode=story');
    });

    it('check for a11y errors on the slider with a range', () => {
        cy.checkPageA11y('iframe.html?id=form-slider--slider-range&args=&viewMode=story');
    });

    it('check for a11y errors on the slider with a circle', () => {
        cy.checkPageA11y('iframe.html?id=form-slider--circle&args=&viewMode=story');
    });
});
/// <reference types="cypress"/>

describe("Radio component", () => {
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=form-radio--info&args=&viewMode=story');
    });
});
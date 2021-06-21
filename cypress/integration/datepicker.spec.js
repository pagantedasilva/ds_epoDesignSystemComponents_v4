/// <reference types="cypress"/>

describe("Datepicker component", () => {

    it('check for a11y errors', () => {
        cy.checkPageA11y('http://localhost:56266/iframe.html?id=form-datepicker--info&viewMode=story');
    });

});
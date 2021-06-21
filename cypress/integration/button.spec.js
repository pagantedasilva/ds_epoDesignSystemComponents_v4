/// <reference types="cypress"/>

describe("Button component", () => {

    // beforeEach(() => {
    //     cy.visit('http://localhost:65158/iframe.html?id=basics-button--info&args=&viewMode=story');
    //     it('has a title', () => {
    //         cy.contains('Button');
    //     });
    // });

    // it('contains something', () => {
    //     cy.visit('http://localhost:58383/iframe.html?id=basics-button--info&args=&viewMode=story');
    //     cy.contains('Button');
    //     cy.injectAxe();
    //     cy.checkA11y();
    // });
    beforeEach(() => {
        it('check for a11y errors', () => {
            cy.checkPageA11y('http://localhost:56266/iframe.html?id=basics-button--info&args=&viewMode=story');
        });
    });
});
/// <reference types="cypress"/>

describe("Button component", () => {
   
    // beforeEach(() => {
    //     cy.visit('http://localhost:65158/iframe.html?id=basics-button--info&args=&viewMode=story');
        
    //     // it('has a title', () => {
    //     //     cy.contains('Button');
    //     // });
        
    // });

    it('contains something', () => {
        cy.visit('http://localhost:65158/iframe.html?id=basics-button--info&args=&viewMode=story');
        cy.contains('Button');
        cy.injectAxe();
        cy.checkA11y();
    });
});
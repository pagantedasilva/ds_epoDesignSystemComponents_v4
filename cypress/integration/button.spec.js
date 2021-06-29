/// <reference types="cypress"/>

describe("Button component", () => {
    // beforeEach(() => {
    //     cy.visit('http://localhost:65158/iframe.html?id=basics-button--info&args=&viewMode=story');
    //     it('has a title', () => {
    //         cy.contains('Button');
    //     });
    // });
    it('check for a11y errors on the default page', () => {
        cy.checkPageA11y('iframe.html?id=basics-button--info&args=&viewMode=story');
    });

    it('contains the button', () => {
        cy.contains('Button');
    });

    it('check for a11y errors with themes', () => {
        cy.checkPageA11y('iframe.html?id=basics-button--themes&args=&viewMode=story');
    });

    it('contains the themes buttons', () => {
        cy.contains('Primary');
        cy.contains('Secondary');
        cy.contains('Tertiary');
    });

    it('check for a11y errors with icons', () => {
        cy.checkPageA11y('iframe.html?id=basics-button--icons&args=&viewMode=story');
    });

    it('contains icons', () => {
        cy.contains('Before');
        cy.contains('After');
    });
});
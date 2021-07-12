/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Card component", () => {
    it('check for a11y errors on a simple card', () => {
        cy.visitPage('iframe.html?id=information-card--simple-card&args=&globals=measureEnabled:false&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on card with thumbnail and call to action', () => {
        cy.visitPage('iframe.html?id=information-card--card-with-thumbnail-and-call-to-action&args=&globals=measureEnabled:false&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
    it('check for a11y errors on card with thumbnail and call to action after clicking button', () => {
        cy.get('#root button').click();
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on card with scroll and custom icon', () => {
        cy.visitPage('iframe.html?id=information-card--scroll-and-custom-icon&globals=measureEnabled:false&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
    it('check for a11y errors on card with scroll and custom icon after selecting one checkbox', () => {
        cy.get('#root p:nth-child(3)').click();
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on card with expanded mode', () => {
        cy.visitPage('iframe.html?id=information-card--expanded&globals=measureEnabled:false&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on card with custom background', () => {
        cy.visitPage('iframe.html?id=information-card--custom-background&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on card with no separator', () => {
        cy.visitPage('iframe.html?id=information-card--no-separator&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
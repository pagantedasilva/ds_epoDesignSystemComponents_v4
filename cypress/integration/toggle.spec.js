/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Toggle component", () => {
    it('check for a11y errors on the default toggle label', () => {
        cy.visitPage('iframe.html?id=form-toggle--default&args=&viewMode=story');
        cy.checkA11y('#root span:first-child', null, reportConfig);
    });

    it('check for a11y errors on the default toggle button', () => {
        cy.checkA11y('#root span:nth-child(2)', null, reportConfig);
    });

    it('check for a11y errors on forms in error mode', () => {
        cy.visitPage('iframe.html?id=form-toggle--error&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on forms in disabled mode', () => {
        cy.visitPage('iframe.html?id=form-toggle--disabled&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
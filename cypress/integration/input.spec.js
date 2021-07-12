/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Input component", () => {
    it('check for a11y errors on the default input', () => {
        cy.visitPage('iframe.html?id=form-input--info&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });
    it('check for a11y errors after typing in the input field', () => {
        cy.get('#id-input').type('Hello, World');
        cy.checkA11y('#root input', null, reportConfig);
    });

    it('check for a11y errors on forms with base variants', () => {
        cy.visitPage('iframe.html?id=form-input--base&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on forms with icons', () => {
        cy.visitPage('iframe.html?id=form-input--icons&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on forms with numbers', () => {
        cy.visitPage('iframe.html?id=form-input--number&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on forms with passwords', () => {
        cy.visitPage('iframe.html?id=form-input--password&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on forms with colors', () => {
        cy.visitPage('iframe.html?id=form-input--color&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });
});
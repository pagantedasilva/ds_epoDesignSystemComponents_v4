/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Button component", () => {
    it('check for a11y errors on the default button', () => {
        cy.visitPage('iframe.html?id=basics-button--info&args=&viewMode=story');
        cy.checkA11y('#root button:first-child', null, reportConfig);
    });

    it('check for a11y errors in theme primary', () => {
        cy.visitPage('iframe.html?id=basics-button--themes&args=&viewMode=story');
        cy.checkA11y('#root button:first-child', null, reportConfig);
    });

    it('check for a11y errors in theme secondary', () => {
        cy.visitPage('iframe.html?id=basics-button--themes&args=&viewMode=story');
        cy.checkA11y('#root button:nth-child(2)', null, reportConfig);
    });

    it('check for a11y errors in theme tertiary', () => {
        cy.visitPage('iframe.html?id=basics-button--themes&args=&viewMode=story');
        cy.checkA11y('#root button:last-child', null, reportConfig);
    });

    it('check for a11y errors in icon with word before', () => {
        cy.visitPage('iframe.html?id=basics-button--icons&args=&viewMode=story');
        cy.checkA11y('#root button:first-child', null, reportConfig);
    });

    it('check for a11y errors in icon with word after', () => {
        cy.visitPage('iframe.html?id=basics-button--icons&args=&viewMode=story');
        cy.checkA11y('#root button:nth-child(2)', null, reportConfig);
    });

    it('check for a11y errors in icon pencil', () => {
        cy.visitPage('iframe.html?id=basics-button--icons&args=&viewMode=story');
        cy.checkA11y('#root button:last-child', null, reportConfig);
    });
});
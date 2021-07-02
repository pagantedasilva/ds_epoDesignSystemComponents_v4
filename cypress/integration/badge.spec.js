/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Badge component", () => {
    it('check for a11y errors on the default badge', () => {
        cy.visitPage('iframe.html?id=information-badge--info&args=&viewMode=story');
        cy.checkA11y('#root span:first-child', null, reportConfig);
    });

    it('check for a11y errors on the theme red', () => {
        cy.visitPage('iframe.html?id=information-badge--themes&args=&viewMode=story');
        cy.checkA11y('#root span:first-child', null, reportConfig);
    });

    it('check for a11y errors on the theme green', () => {
        cy.visitPage('iframe.html?id=information-badge--themes&args=&viewMode=story');
        cy.checkA11y('#root span:nth-child(2)', null, reportConfig);
    });

    it('check for a11y errors on the theme grey', () => {
        cy.visitPage('iframe.html?id=information-badge--themes&args=&viewMode=story');
        cy.checkA11y('#root span:nth-child(3)', null, reportConfig);
    });

    it('check for a11y errors on the theme blue', () => {
        cy.visitPage('iframe.html?id=information-badge--themes&args=&viewMode=story');
        cy.checkA11y('#root span:last-child', null, reportConfig);
    });
});
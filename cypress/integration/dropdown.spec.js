/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Dropdown component", () => {
    it('check for a11y errors on the default dropdown', () => {
        cy.visitPage('iframe.html?id=form-dropdown--info&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors with multi-select form', () => {
        cy.visitPage('iframe.html?id=form-dropdown--preset-multi&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors with multi-select form with tags', () => {
        cy.visitPage('iframe.html?id=form-dropdown--preset-multi-tags&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors with form items after depending on label', () => {
        cy.visitPage('iframe.html?id=form-dropdown--item-after-depending-on-label-info&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors with different form variants', () => {
        cy.visitPage('iframe.html?id=form-dropdown--variants&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });
});
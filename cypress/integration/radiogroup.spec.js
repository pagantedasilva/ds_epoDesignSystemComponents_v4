/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Radio component", () => {
    it('check for a11y errors on the default radio-group', () => {
        cy.visitPage('iframe.html?id=form-radiogroup--info&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on buttons with custom descriptions', () => {
        cy.visitPage('iframe.html?id=form-radiogroup--custom-descriptions&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on buttons with vertical alignment', () => {
        cy.visitPage('iframe.html?id=form-radiogroup--vertical&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on buttons with horizontal alignment', () => {
        cy.visitPage('iframe.html?id=form-radiogroup--horizontal&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });
});
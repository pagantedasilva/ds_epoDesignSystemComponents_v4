/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Button-group component", () => {
    it('check for a11y errors on different buttons with different variants', () => {
        cy.visitPage('iframe.html?id=basics-buttongroup--variants&args=&viewMode=story');
        cy.checkA11y('#root button', null, reportConfig);
    });

    it('check for a11y errors on different buttons with icons', () => {
        cy.visitPage('iframe.html?id=basics-buttongroup--icon&args=&viewMode=story');
        cy.checkA11y('#root button', null, reportConfig);
    });

    it('check for a11y errors on different buttons with tooltip', () => {
        cy.visitPage('iframe.html?id=basics-buttongroup--tooltips&args=&viewMode=story');
        cy.checkA11y('#root button', null, reportConfig);
    });

    it('check for a11y errors on different buttons with different sizes', () => {
        cy.visitPage('iframe.html?id=basics-buttongroup--size&args=&viewMode=story');
        cy.checkA11y('#root button', null, reportConfig);
    });

    it('check for a11y errors on different buttons with checkbox', () => {
        cy.visitPage('iframe.html?id=basics-buttongroup--checkbox&args=&viewMode=story');
        cy.checkA11y('#root button', null, reportConfig);
    });

    it('check for a11y errors on different buttons with dropdown', () => {
        cy.visitPage('iframe.html?id=basics-buttongroup--dropdown&args=&viewMode=story');
        cy.checkA11y('#root button', null, reportConfig);
    });
});
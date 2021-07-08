/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Header component", () => {
    it('check for a11y errors on the header utility component', () => {
        cy.visitPage('iframe.html?id=navigation-header--utility-component&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on a basic header', () => {
        cy.visitPage('iframe.html?id=navigation-header--basic-header&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on the header with only drawer menu', () => {
        cy.visitPage('iframe.html?id=navigation-header--only-drawer-menu-in-header&globals=measureEnabled:false&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on a basic header with no drawer menu', () => {
        cy.visitPage('iframe.html?id=navigation-header--no-drawer-menu-in-header&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
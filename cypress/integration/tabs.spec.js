/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Breadcrumbs component", () => {
    it('check for a11y errors with default tabs', () => {
        cy.visitPage('iframe.html?id=navigation-tabs--info&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on tabs with icons', () => {
        cy.visitPage('iframe.html?id=navigation-tabs--icon&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on tabs with header colour', () => {
        cy.visitPage('iframe.html?id=navigation-tabs--header-color&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on tabs with vertical layout', () => {
        cy.visitPage('iframe.html?id=navigation-tabs--vertical&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on tabs with reverse layout', () => {
        cy.visitPage('iframe.html?id=navigation-tabs--reverse&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on tabs to fit', () => {
        cy.visitPage('iframe.html?id=navigation-tabs--fit-tabs&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
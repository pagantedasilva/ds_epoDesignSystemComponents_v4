/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Text-area component", () => {
    it('check for a11y errors on the default text-area', () => {
        cy.visitPage('iframe.html?id=form-textarea--info&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on forms with disabled mode', () => {
        cy.visitPage('iframe.html?id=form-textarea--disabled&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on forms with error mode', () => {
        cy.visitPage('iframe.html?id=form-textarea--error&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on forms with positive mode', () => {
        cy.visitPage('iframe.html?id=form-textarea--positive&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on forms with readonly mode', () => {
        cy.visitPage('iframe.html?id=form-textarea--readonly&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on form with resizable mode', () => {
        cy.visitPage('iframe.html?id=form-textarea--resizable&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
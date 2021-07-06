/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Datepicker component", () => {
    it('check for a11y errors with default form', () => {
        cy.visitPage('iframe.html?id=form-datepicker--info&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on datepicker with disabled form', () => {
        cy.visitPage('iframe.html?id=form-datepicker--disabled&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on datepicker with error form', () => {
        cy.visitPage('iframe.html?id=form-datepicker--error&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on datepicker with positive form', () => {
        cy.visitPage('iframe.html?id=form-datepicker--positive&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });

    it('check for a11y errors on datepicker with clearable form', () => {
        cy.visitPage('iframe.html?id=form-datepicker--clearable&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });
});
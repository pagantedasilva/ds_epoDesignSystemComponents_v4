/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Slider component", () => {
    it('check for a11y errors on the default slider', () => {
        cy.visitPage('iframe.html?id=form-slider--default&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on the default and disabled mode', () => {
        cy.visitPage('iframe.html?id=form-slider--default-disabled&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on slider with a range', () => {
        cy.visitPage('iframe.html?id=form-slider--slider-range&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on slider with a circle', () => {
        cy.visitPage('iframe.html?id=form-slider--circle&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
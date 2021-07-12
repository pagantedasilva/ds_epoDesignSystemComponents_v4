/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Checkbox component", () => {
    it('check for a11y errors on checkboxes with horizontal layout', () => {
        cy.visitPage('iframe.html?id=form-checkbox--horizontal-layout&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on checkboxes with icons', () => {
        cy.visitPage('iframe.html?id=form-checkbox--custom-with-icons&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });

    it('check for a11y errors on checkboxes with nested group', () => {
        cy.visitPage('iframe.html?id=form-checkbox--nested-group-layout&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
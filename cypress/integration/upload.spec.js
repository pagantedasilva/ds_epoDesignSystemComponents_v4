/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Upload component", () => {
    it('check for a11y errors on the default upload', () => {
        cy.visitPage('iframe.html?id=form-upload--default&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
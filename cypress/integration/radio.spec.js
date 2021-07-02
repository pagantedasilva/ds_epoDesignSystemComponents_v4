/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Radio component", () => {
    it('check for a11y errors on the default radio button', () => {
        cy.visitPage('iframe.html?id=form-radio--info&args=&viewMode=story');
        cy.checkA11y('#root div', null, reportConfig);
    });
});
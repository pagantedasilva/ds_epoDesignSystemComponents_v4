/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Avatar component", () => {
    it('check for a11y errors on the default avatar', () => {
        cy.visitPage('iframe.html?id=information-avatar--info&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root', null, reportConfig);
    });
});
/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Breadcrumbs component", () => {
    it('check for a11y errors with default breadcrumbs', () => {
        cy.visitPage('iframe.html?id=navigation-breadcrumbs--info&globals=measureEnabled:false&viewMode=story');
        cy.checkA11y('#root li', null, reportConfig);
    });

    it('check for a11y errors on breadcrumbs with icons', () => {
        cy.visitPage('iframe.html?id=navigation-breadcrumbs--icon&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root li', null, reportConfig);
    });

    it('check for a11y errors on breadcrumbs with colapsed mode', () => {
        cy.visitPage('iframe.html?id=navigation-breadcrumbs--collapse&globals=measureEnabled:false&args=&viewMode=story');
        cy.checkA11y('#root li', null, reportConfig);

    });

    it('check for a11y errors on breadcrumbs after removing colapsed mode', () => {
        cy.get('#root button').click();
        cy.checkA11y('#root li', null, reportConfig);
    });
});
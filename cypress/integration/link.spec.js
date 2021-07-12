/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js'

describe("Link component", () => {
    it('check for a11y errors on the default link', () => {
        cy.visitPage('iframe.html?id=navigation-link--info&args=&viewMode=story');
        cy.checkA11y('#root a:first-child', null, reportConfig);
    });

    it('check for a11y errors on link with icons', () => {
        cy.visitPage('iframe.html?id=navigation-link--icons&args=&viewMode=story');
        cy.checkA11y('#root p:first-child', null, reportConfig);
    });

    it('check for a11y errors on link with react router', () => {
        cy.visitPage('iframe.html?id=navigation-link--with-react-route&args=&viewMode=story');
        cy.checkA11y('#root span:first-child', null, reportConfig);
    });
});
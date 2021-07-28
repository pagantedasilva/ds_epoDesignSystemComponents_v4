/// <reference types="cypress"/>

import { reportConfig } from '../support/commands.js';

describe('Radio-group component', () => {
	it('check for a11y errors on the default radio-group', () => {
		cy.visitPage('iframe.html?id=form-radiogroup--info&args=&viewMode=story');
		cy.checkA11y('#root div', null, reportConfig);
	});

	it('check for a11y errors on radio-group with custom descriptions', () => {
		cy.visitPage('iframe.html?id=form-radiogroup--custom-descriptions&args=&viewMode=story');
		cy.checkA11y('#root div', null, reportConfig);
	});

	it('check for a11y errors on radio-group with vertical alignment', () => {
		cy.visitPage('iframe.html?id=form-radiogroup--vertical&args=&viewMode=story');
		cy.checkA11y('#root div', null, reportConfig);
	});

	it('check for a11y errors on radio-group with horizontal alignment', () => {
		cy.visitPage('iframe.html?id=form-radiogroup--horizontal&args=&viewMode=story');
		cy.checkA11y('#root div', null, reportConfig);
	});
});

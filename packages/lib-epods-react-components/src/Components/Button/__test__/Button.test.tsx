import * as React from 'react';
import { render, cleanup } from '@testing-library/react';
import { Info, Themes } from '../storybook/Button.stories';
import { axe, toHaveNoViolations } from 'jest-axe';
import { withThemeProvider } from '../../../Utilities/test/test-utils';

afterEach(cleanup);
expect.extend(toHaveNoViolations);

describe('Datepicker component Tests', () => {
	// ================================== TEST ==================================
	test('Renders without crashing', async () => {
		const info = render(
			<Info>
				<div> </div>
			</Info>,
		);
	});

	// ================================== TEST ==================================
	test('Info', async () => {
		const { container } = render(<Info />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	// ================================== TEST ==================================
	test('Themes', async () => {
		// @ts-ignore
		const { container } = render(withThemeProvider(() => <Themes />));
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	// test('Cypress', async () => {
	// 	cypress.visit('https://todo.app.com');
	// });
});

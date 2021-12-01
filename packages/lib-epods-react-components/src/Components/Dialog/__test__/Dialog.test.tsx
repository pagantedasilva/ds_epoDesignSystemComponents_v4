import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Dialog, TestDialog } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dialog component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TestDialog />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const DialogWithTheme = wrappedWithTheme(
			<>
				<Dialog icon="chat" kind="positive" isOpen data-testid="epo-dialog" header="Test header">
					<p>Dialog body text</p>
				</Dialog>
			</>,
		);
		render(<DialogWithTheme />);
		expect(screen.getByText('Test header')).toBeInTheDocument();
	});

	test('is opened', () => {
		const DialogWithTheme = wrappedWithTheme(
			<Dialog icon="chat" kind="neutral" isOpen data-testid="epo-dialog" header="Test header">
				<p>Dialog body text</p>
			</Dialog>,
		);
		render(<DialogWithTheme />);
		expect(screen.getByText('Dialog body text')).toBeInTheDocument();
	});
	xtest('is rendered with clear base icon', () => {
		const DialogWithTheme = wrappedWithTheme(
			<Dialog kind="neutral" isOpen data-testid="epo-dialog" header="Test header">
				<p>Dialog body text</p>
			</Dialog>,
		);
		render(<DialogWithTheme />);
		expect(screen.getByText('clear')).toBeInTheDocument();
	});
});

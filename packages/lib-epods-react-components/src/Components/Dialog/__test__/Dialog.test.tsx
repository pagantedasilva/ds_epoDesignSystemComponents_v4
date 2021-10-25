import React from 'react';
import { render, screen } from '@testing-library/react';

import { Dialog } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dialog component', () => {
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
	test('is rendered with clear base icon', () => {
		const DialogWithTheme = wrappedWithTheme(
			<Dialog kind="neutral" isOpen data-testid="epo-dialog" header="Test header">
				<p>Dialog body text</p>
			</Dialog>,
		);
		render(<DialogWithTheme />);
		expect(screen.getByText('clear')).toBeInTheDocument();
	});
});

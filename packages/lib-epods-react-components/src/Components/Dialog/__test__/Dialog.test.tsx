import React, { useState } from 'react';
import { render, fireEvent, screen } from '@testing-library/react';

import { Dialog } from '..';
import { Button } from '../../Button';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dialog component', () => {
	test('is rendered', () => {
		const DialogWithTheme = wrappedWithTheme(
			<>
				<Dialog icon="chat" kind="neutral" isOpen data-testid="epo-dialog" header="Test header">
					<p>Dialog body text</p>
				</Dialog>
			</>,
		);

		render(<DialogWithTheme />);
		expect(screen.getByText('Open dialog')).toBeInTheDocument();
		expect(screen.getByText('Dialog body text')).toBeInTheDocument();
	});

	test('is opened', () => {
		const [isOpen, setIsOpen] = useState(false);
		const DialogWithTheme = wrappedWithTheme(
			<>
				<Button onClick={() => setIsOpen(true)} data-testid="epo-dialog-button">
					Open dialog
				</Button>
				<Dialog icon="chat" kind="neutral" isOpen={isOpen} data-testid="epo-dialog" header="Test header">
					<p>Dialog body text</p>
				</Dialog>
			</>,
		);

		render(<DialogWithTheme />);
		expect(screen.getByText('Open dialog')).toBeInTheDocument();
		expect(screen.getByText('Dialog body text')).not.toBeInTheDocument();
		fireEvent.click(screen.getByTestId('epo-panel-button'));
		expect(screen.getByText('Dialog body text')).toBeInTheDocument();
	});
});

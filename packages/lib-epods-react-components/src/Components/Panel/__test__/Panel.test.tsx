import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Panel, TestPanel } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Panel component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestPanel />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const PanelWithTheme = wrappedWithTheme(
			<Panel data-testid="epo-panel" title="Panel header">
				Panel body text
			</Panel>,
		);
		render(<PanelWithTheme />);
		expect(screen.getByText('Panel header')).toBeInTheDocument();
	});

	test('is opened', async () => {
		const PanelWithTheme = wrappedWithTheme(
			<Panel data-testid="epo-panel" title="Panel header" expanded>
				Panel body text
			</Panel>,
		);
		render(<PanelWithTheme />);
		expect(screen.getByTestId('epo-panel')).toContainHTML('aria-expanded="true"');
		expect(screen.getByText('Panel body text')).toBeInTheDocument();
	});

	xtest('is closed when clicked on the panel', async () => {
		const onClose = jest.fn();

		const PanelWithTheme = wrappedWithTheme(
			<Panel data-testid="epo-panel" title="Panel header" expanded onChange={onClose}>
				Panel body text
			</Panel>,
		);
		render(<PanelWithTheme />);
		expect(screen.getByText('keyboard_arrow_down')).toBeInTheDocument();
		await fireEvent.click(screen.getByText('Panel header'));
		expect(onClose).toBeCalled();
	});

	xtest('is rendered with base icons', async () => {
		const PanelWithTheme = wrappedWithTheme(
			<Panel data-testid="epo-panel" title="Panel header">
				Panel body text
			</Panel>,
		);

		render(<PanelWithTheme />);

		expect(screen.getByText('keyboard_arrow_right')).toBeInTheDocument();
	});
});

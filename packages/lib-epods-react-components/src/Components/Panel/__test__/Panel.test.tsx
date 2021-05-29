import React from 'react';
import { render, fireEvent, screen, within } from '@testing-library/react';

import { Panel } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Panel component', () => {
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
});

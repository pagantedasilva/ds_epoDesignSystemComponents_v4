import React from 'react';
import { render, getByRole, fireEvent, screen, getByLabelText } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Toggle } from '../';

describe('Toggle component', () => {
	test('is rendered', () => {
		const ToggleWithTheme = wrappedWithTheme(<Toggle data-testid="epo-toggle">Toggle label</Toggle>);
		const { getByTestId } = render(<ToggleWithTheme />);
		expect(getByTestId('epo-toggle')).toMatchSnapshot();
	});

	test('is rendered in disabled mode', () => {
		const ToggleDisabledWithTheme = wrappedWithTheme(
			<Toggle data-testid="epo-toggle-disabled" disabled>
				Toggle label
			</Toggle>,
		);
		const { getByTestId } = render(<ToggleDisabledWithTheme />);
		expect(getByTestId('epo-toggle-disabled')).toMatchSnapshot();
	});

	xtest('is rendered with on state then user clicks and check the state', () => {
		// TODO
		const ToggleStateWithTheme = wrappedWithTheme(
			<Toggle data-testid="epo-toggle-state" checked={true}>
				Toggle label
			</Toggle>,
		);
		const { getByTestId } = render(<ToggleStateWithTheme />);
		const toggle = getByTestId('epo-toggle-state');

		expect(getByRole(toggle, 'checkbox')).toHaveAttribute('checked', 'true');
		expect(getByLabelText(toggle, 'toggle')).toHaveAttribute('aria-checked', 'true');
		expect(toggle).toHaveAttribute('aria-checked', 'true');

		fireEvent.click(getByLabelText(toggle, 'toggle'));
		fireEvent.click(screen.getByTestId('epo-toggle-state'));
		fireEvent.change(toggle, { checked: false });
		fireEvent.change(toggle, { target: { checked: false } });
		userEvent.click(screen.getByLabelText('toggle'));

		expect(getByLabelText(toggle, 'toggle')).toHaveAttribute('aria-checked', 'false');
		expect(getByRole(toggle, 'checkbox')).toHaveAttribute('checked', 'false');
		expect(getByTestId('epo-toggle-state')).toMatchSnapshot();
	});
});

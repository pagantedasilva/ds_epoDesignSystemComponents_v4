import React from 'react';
import { render, fireEvent, getByLabelText } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Toggle } from '../';

const DefaultToggle = (props: any) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<Toggle
			checked={isChecked}
			onChange={(e: any) => setChecked(e.target.checked)}
			data-testid={props['data-testid']}
		>
			Toggle label
		</Toggle>
	);
};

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

	test('is rendered with default state (off) then user clicks and check the state (on)', () => {
		const ToggleStateWithTheme = wrappedWithTheme(<DefaultToggle data-testid="epo-toggle-state" />);
		const { getByTestId } = render(<ToggleStateWithTheme />);
		const toggle = getByTestId('epo-toggle-state');

		expect(getByLabelText(toggle, 'toggle')).toHaveAttribute('aria-checked', 'false');
		fireEvent.click(toggle);
		expect(getByLabelText(toggle, 'toggle')).toHaveAttribute('aria-checked', 'true');
	});
});

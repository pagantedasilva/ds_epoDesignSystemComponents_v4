import React from 'react';
import { render } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Textarea } from '../';

describe('Textarea component', () => {
	test('is rendered in read mode', () => {
		const TextareatWithTheme = wrappedWithTheme(
			<Textarea
				readOnly
				placeholder="Placeholder"
				id="textarea-read"
				value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
				data-testid="epo-textarea-read"
			/>,
		);
		const { getByTestId } = render(<TextareatWithTheme />);
		expect(getByTestId('epo-textarea-read')).toMatchSnapshot();
	});

	test('is rendered in disabled mode', () => {
		const TextareatWithTheme = wrappedWithTheme(
			<Textarea
				disabled
				placeholder="Placeholder"
				id="textarea-disabled"
				value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
				data-testid="epo-textarea-disabled"
			/>,
		);
		const { getByTestId } = render(<TextareatWithTheme />);
		expect(getByTestId('epo-textarea-disabled')).toMatchSnapshot();
	});

	test('is rendered in error mode', () => {
		const TextareatWithTheme = wrappedWithTheme(
			<Textarea
				error
				placeholder="Placeholder"
				id="textarea-error"
				value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
				data-testid="epo-textarea-error"
			/>,
		);
		const { getByTestId } = render(<TextareatWithTheme />);
		expect(getByTestId('epo-textarea-error')).toMatchSnapshot();
	});
});

import React from 'react';
import { render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Textarea } from '../';

describe('Textarea component', () => {
	test('is rendered in read mode', () => {
		const TextareaWithTheme = wrappedWithTheme(
			<Textarea
				readOnly
				placeholder="Placeholder"
				id="textarea-read"
				value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
				data-testid="epo-textarea-read"
			/>,
		);

		render(<TextareaWithTheme />);

		expect(
			screen.getByText(
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			),
		).toBeInTheDocument();
	});

	test('is rendered in disabled mode', () => {
		const TextareaWithTheme = wrappedWithTheme(
			<Textarea
				disabled
				placeholder="Placeholder"
				id="textarea-disabled"
				value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
				data-testid="epo-textarea-disabled"
			/>,
		);

		const { container } = render(<TextareaWithTheme />);

		expect(
			screen.getByText(
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			),
		).toBeInTheDocument();

		expect(container.querySelector('textarea')).toHaveAttribute('aria-disabled', 'true');
	});

	test('is rendered in error mode', () => {
		const TextareaWithTheme = wrappedWithTheme(
			<Textarea
				error
				placeholder="Placeholder"
				id="textarea-error"
				value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
				data-testid="epo-textarea-error"
			/>,
		);

		const { container } = render(<TextareaWithTheme />);

		expect(
			screen.getByText(
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			),
		).toBeInTheDocument();

		expect(container.querySelector('textarea')).toHaveAttribute('aria-invalid', 'true');
	});
});

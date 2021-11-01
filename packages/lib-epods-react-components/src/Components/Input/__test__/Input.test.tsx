import React from 'react';
<<<<<<< HEAD
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
=======
import { render, screen } from '@testing-library/react';
>>>>>>> 5a984ebea234b9054f1401a439078e3b734b30c3

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Input, TestInput } from '../';

describe('Input component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestInput />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const InputWithTheme = wrappedWithTheme(
			<Input
				tabIndex={0}
				name="name"
				id="id-input"
				data-test="test"
				aria-label="Real label"
				className="w-8-24"
				value="test123"
				data-testid="epo-input"
			/>,
		);
		const { getByTestId } = render(<InputWithTheme />);
		expect(getByTestId('epo-input')).toMatchSnapshot();
	});

	test('is rendered with icons', () => {
		const InputWithTheme = wrappedWithTheme(
			<Input
				tabIndex={0}
				name="name"
				id="id-input"
				data-test="test"
				aria-label="Real label"
				className="w-8-24"
				value="test123"
				data-testid="epo-input"
				iconBefore="search"
			/>,
		);
		const { getByText } = render(<InputWithTheme />);
		expect(getByText('search')).toBeInTheDocument();
	});

	test('is rendered as number', () => {
		const InputWithTheme = wrappedWithTheme(
			<Input
				type="number"
				placeholder="Placeholder"
				aria-label="Real label"
				className="w-8-24"
				value="test123"
				data-testid="epo-input"
				iconBefore="search"
				inputMode="numeric"
			/>,
		);
		const { getByTestId } = render(<InputWithTheme />);
		expect(getByTestId('epo-input')).toMatchSnapshot();
	});

	test('is rendered as password', () => {
		const InputWithTheme = wrappedWithTheme(
			<Input
				className="w-8-24"
				value="test123"
				data-testid="epo-input"
				placeholder="Placeholder"
				aria-label="Real label"
				type="password"
			/>,
		);
		const { getByTestId } = render(<InputWithTheme />);

		expect(getByTestId('epo-input').children[0].children[0]).toHaveAttribute('type', 'password');
		expect(screen.getByText('visibility')).toBeInTheDocument();
	});
});

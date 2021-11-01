import React from 'react';
import { render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Input } from '../';

describe('Input component', () => {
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

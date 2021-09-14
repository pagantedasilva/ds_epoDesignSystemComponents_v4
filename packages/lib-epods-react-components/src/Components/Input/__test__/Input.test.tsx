import React from 'react';
import { render } from '@testing-library/react';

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
		const { container } = render(<InputWithTheme />);
		const inputParent = container.firstChild;
		const input = inputParent?.firstChild;
		const inputIconWrapper = input?.firstChild;
		const inputIcon = inputIconWrapper?.firstChild;

		expect(container).toBeInTheDocument();
		expect(inputParent).toBeInTheDocument();
		expect(inputParent).not.toHaveClass();
		expect(inputIcon).toHaveClass('icon-search');
		expect(inputIcon).toContainHTML(
			'<i class="undefined epo-icons icon-search" style="font-size: 1.8rem; height: 1.8rem; width: 1.8rem; color: var(--epods--color-grey-950);"></i>',
		);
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
		const { getByText } = render(<InputWithTheme />);
		expect(getByText('Show password text')).toBeInTheDocument();
	});
});

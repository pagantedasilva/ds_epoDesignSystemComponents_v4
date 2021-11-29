import React from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { DropdownButton, TestDropdownButton } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dropdown button component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestDropdownButton />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const onItemSelect = jest.fn();
		render(
			<DropdownButton
				data-testid="epo-dropdown-button"
				styleListContainer={{
					width: '300px',
				}}
				theme="primary"
				onItemSelect={onItemSelect}
				items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
			/>,
		);

		expect(screen.getByRole('button')).toHaveAttribute('theme', 'primary');
	});

	test('opens the list', async () => {
		const onItemSelect = jest.fn();
		const DropdownComponent = wrappedWithTheme(
			<DropdownButton
				data-testid="epo-dropdown-button"
				styleListContainer={{
					width: '300px',
				}}
				onItemSelect={onItemSelect}
				items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
			/>,
		);

		render(<DropdownComponent />);
		await fireEvent.click(screen.getByRole('button'));

		expect(screen.getByText('Item One')).toBeInTheDocument();
		expect(screen.getByText('Item Two')).toBeInTheDocument();
		expect(screen.getByText('Item Three')).toBeInTheDocument();
	});

	test('selects an item from the list', async () => {
		const onItemSelect = jest.fn();
		const DropdownComponent = wrappedWithTheme(
			<DropdownButton
				data-testid="epo-dropdown-button"
				styleListContainer={{
					width: '300px',
				}}
				onItemSelect={onItemSelect}
				items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
			/>,
		);

		render(<DropdownComponent />);
		await fireEvent.click(screen.getByRole('button'));
		await fireEvent.click(screen.getByText('Item Two'));

		expect(onItemSelect).toHaveBeenCalledTimes(1);
	});

	xtest('is rendered with base icons', () => {
		const onItemSelect = jest.fn();
		render(
			<DropdownButton
				data-testid="epo-dropdown-button"
				styleListContainer={{
					width: '300px',
				}}
				theme="primary"
				onItemSelect={onItemSelect}
				items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
			/>,
		);

		expect(screen.getByText('keyboard_arrow_down')).toBeInTheDocument();
	});
});

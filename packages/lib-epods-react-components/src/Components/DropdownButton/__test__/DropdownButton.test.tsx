import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

import { DropdownButton } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dropdown button component', () => {
	test('is rendered', () => {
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

		const { container } = render(<DropdownComponent />);
		// expect(screen.getByText('keyboard_arrow_down')).toBeInTheDocument();
		// expect(container.classList[1]).toHaveClass('undefined');
		// expect(screen.getByText('icon-keyboard_arrow_down')).toBeInTheDocument();
		const dropdownButtonParent = container.firstChild;
		const dropdownButton = dropdownButtonParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(dropdownButtonParent).toBeInTheDocument();
		expect(dropdownButtonParent).not.toHaveClass();
		expect(dropdownButton).toHaveClass('epo_bq epo_br epo-icons icon-home');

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
});

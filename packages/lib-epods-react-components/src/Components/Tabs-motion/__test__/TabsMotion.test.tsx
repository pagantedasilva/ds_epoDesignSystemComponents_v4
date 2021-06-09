import React from 'react';
import { fireEvent, getByPlaceholderText, getByText, render } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tabs } from '../';
import { Tab } from '../../Tab-motion';
import { MIcon } from '../../Icon';

describe('Tabs component', () => {
	test('is rendered', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs">
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third">Content 3</Tab>
			</Tabs>,
		);
		const { getByTestId } = render(<TabsWithTheme />);
		expect(getByTestId('epo-tabs')).toMatchSnapshot();
	});

	test('while the user navigates through tabs', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs-navigate">
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third">Content 3</Tab>
			</Tabs>,
		);
		const { getByTestId } = render(<TabsWithTheme />);
		const tabsTestId = getByTestId('epo-tabs-navigate');

		expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'true');
		expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'false');
		fireEvent.click(getByText(tabsTestId, 'Second'));
		expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'true');
		expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'false');
		fireEvent.click(getByText(tabsTestId, 'Third'));
		expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'true');
	});

	test('with icons', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs-icon">
				<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
					Content 1
				</Tab>
				<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
					Content 2
				</Tab>
				<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
					Content 3
				</Tab>
			</Tabs>,
		);
		const { getByTestId } = render(<TabsWithTheme />);
		// expect(getByText(getByTestId('epo-tabs-icon'), 'First')).toHaveAttribute('icon', 'open_in_new');
		expect(getByTestId('epo-tabs-icon')).toMatchSnapshot();
	});

	xtest('with active tab', () => {
		const TabsWithTheme = wrappedWithTheme(<Tabs data-testid="epo-tabs" />);
		const { getByTestId } = render(<TabsWithTheme />);
		expect(getByTestId('epo-tabs')).toMatchSnapshot();
	});
});

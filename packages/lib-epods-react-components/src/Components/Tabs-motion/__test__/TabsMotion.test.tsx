import React from 'react';
import { fireEvent, getByText, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tabs } from '../';
import { Tab } from '../../Tab-motion';
import { MIcon } from '../../Icon';

describe('Tabs-motion component', () => {
	const TabsWithThemeDefault = wrappedWithTheme(
		<Tabs data-testid="epo-tabs">
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TabsWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { getByTestId } = render(<TabsWithThemeDefault />);
		expect(getByTestId('epo-tabs')).toMatchSnapshot();
	});

	xtest('while the user navigates through tabs and checks active tab', () => {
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

	test('is rendered with icons', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs-icon">
				<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
					Content 1
				</Tab>
				<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
					Content 2
				</Tab>
				<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
					Content 3
				</Tab>
			</Tabs>,
		);
		const { getByTestId } = render(<TabsWithTheme />);
		expect(getByTestId('epo-tabs-icon')).toMatchSnapshot();
	});

	test('is rendered with base icons', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs" arrows>
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third">Content 3</Tab>
			</Tabs>,
		);
		const { container } = render(<TabsWithTheme />);
		expect(container.querySelector('.icon-navigate_before')).toBeInTheDocument();
		expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
	});
});

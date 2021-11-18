import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { List, TestList } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const FIRST_CHILD = [
	{ label: 'You have to update the style' },
	{ label: '..and then the overrides props' },
	{ label: 'with a custom component' },
];

const items = [
	{ label: 'Nested item One', subList: FIRST_CHILD },
	{ label: 'Nested item Two' },
	{ label: 'Nested item Three' },
	{ label: 'Nested item Four' },
];

describe('List component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestList />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered with base icons', () => {
		const DPComponent = wrappedWithTheme(
			<List
				onItemSelect={(item: any) => {
					console.log(`${item.item.label} selected`);
				}}
				items={items}
				styleListContainer={{
					width: '300px',
				}}
			/>,
		);
		render(<DPComponent />);

		expect(screen.getByText('chevron_right')).toBeInTheDocument();
	});
});

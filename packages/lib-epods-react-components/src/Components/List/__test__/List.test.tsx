import React from 'react';
import { render, screen } from '@testing-library/react';

import { List } from '../';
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
	xtest('is rendered with base icons', () => {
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

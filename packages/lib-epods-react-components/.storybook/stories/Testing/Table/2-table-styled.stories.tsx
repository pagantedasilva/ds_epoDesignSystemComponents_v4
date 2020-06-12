import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { TableStyled, Button, Feedback as EpoFeedback } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { State, Store } from '@sambego/storybook-state';
import { useEffect } from 'react';

export default {
	title: 'TableStyled',
	component: TableStyled,
};

const store = new Store({
	data: [
		[false, 'Henry', 'Carter', 'henrv.carter@example.com'],
		[false, 'Liam', 'Perez', 'liam.perez@example.com'],
		[false, 'Justin', 'Garcia', 'justin.garcia@example.com'],
		[true, 'Jordan', 'Howard', 'jordan.howard@example.com'],
		[false, 'Jacob', 'Riviera', 'jacob.riviera@example.com'],
		[false, 'Robert', 'Williams', 'robert.williams@example.com'],
		[false, 'Maya', 'Sullivan', 'maya.sullivan@example.com'],
		[false, 'Andrew', 'Robinson', 'andrew.robinson@example.com'],
		[false, 'Samantha', 'Collins', 'samantha.collins@example.com'],
		[false, 'Angel', 'Clark', 'angel.clark@example.com'],
	],
	columns: ['Name', 'Role', 'Delta', 'Actions'],
	title: 'Table Title',
});

storiesOf('Table', module)
	.addParameters({
		info: { disable: false, propTables: [TableStyled], inline: false },
	})
	.add('Table Styled', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return <TableStyled title={state.title} data={state.data} />;
				}}
			</State>
		</StyletronProvider>
	));

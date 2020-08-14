import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Feedback as EpoFeedback } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-table-info.stories';
import { DataTableTemplatingDemo } from './story-components';

export default {
	title: 'DataTable',
	component: DataTable,
};

storiesOf('DataTable', module)
	.addParameters({
		info: { disable: false, propTables: [DataTable], inline: false },
	})
	.add('DataTable template', () => (
		<StyletronProvider value={engine}>
			<DataTableTemplatingDemo />
		</StyletronProvider>
	));

import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Feedback as EpoFeedback } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-table-' });
import { State, Store } from '@sambego/storybook-state';
import { Column } from 'primereact/column';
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

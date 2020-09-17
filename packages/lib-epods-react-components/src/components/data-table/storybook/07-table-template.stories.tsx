import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Feedback as EpoFeedback } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './00-table-info.stories';
import { DataTableTemplatingDemo } from './story-components';

export default {
	title: 'DataTable',
	component: DataTable,
};

storiesOf('Information/DataTable/Examples', module).add('DataTable template', () => (
	<StyletronProvider value={engine}>
		<DataTableTemplatingDemo />
	</StyletronProvider>
));

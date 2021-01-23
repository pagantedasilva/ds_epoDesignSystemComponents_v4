import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable } from '../../';


import { DataTableTemplatingDemo } from './story-components';

export default {
	title: 'DataTable',
	component: DataTable,
};

storiesOf('Information/DataTable', module).add('DataTable template', () => (
	<>
		<DataTableTemplatingDemo />
	</>
));

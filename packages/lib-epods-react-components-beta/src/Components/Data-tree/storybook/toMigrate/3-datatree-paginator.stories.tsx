import React from 'react';
import { storiesOf } from '@storybook/react';

import { DataTree } from '../../';
import { Column } from '../../../Column';
import {exampleData} from './exampleData'

export default {
	title: 'toMigrate/DataTree',
	component: DataTree,
};

storiesOf('ToMigrate/Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree paginator', () => (
		<>
			<DataTree value={exampleData} paginator rows={5}>
				<Column field="name" header="Name" expander></Column>
				<Column field="size" header="Size"></Column>
				<Column field="type" header="Type"></Column>
			</DataTree>
		</>
	));

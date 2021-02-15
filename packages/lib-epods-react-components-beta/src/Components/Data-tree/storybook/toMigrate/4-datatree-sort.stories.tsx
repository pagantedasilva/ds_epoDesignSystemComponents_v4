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
	.add('DataTree sort', () => (
		<>
			<DataTree value={exampleData} defaultSortOrder={-1}>
				<Column field="name" header="Name" expander sortable></Column>
				<Column field="size" header="Size" sortable></Column>
				<Column field="type" header="Type" sortable></Column>
			</DataTree>
			<br />
			<h3>Mutiple</h3>
			<DataTree value={exampleData} sortMode="multiple" defaultSortOrder={-1}>
				<Column field="name" header="Name" expander sortable></Column>
				<Column field="size" header="Size" sortable></Column>
				<Column field="type" header="Type" sortable></Column>
			</DataTree>
		</>
	));

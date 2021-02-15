import React from 'react';
import { storiesOf } from '@storybook/react';

import { DataTree } from '../../';
import { Column } from '../../../Column';
import { Button } from '../../../Button';
import {exampleData} from './exampleData'

export default {
	title: 'toMigrate/DataTree',
	component: DataTree,
};

const actionTemplate = () => {
	return (
		<div>
			<Button iconBefore="edit"></Button> <Button theme="secondary" iconBefore="home"></Button>
		</div>
	);
};
const header = 'File Viewer';
const footer = (
	<div style={{ textAlign: 'left' }}>
		<Button iconBefore="menu" tooltip="Reload" />
	</div>
);

storiesOf('ToMigrate/Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree template', () => (
		<>
			<DataTree value={exampleData} header={header} footer={footer}>
				<Column field="name" header="Name" expander></Column>
				<Column field="size" header="Size"></Column>
				<Column field="type" header="Type"></Column>
				<Column body={actionTemplate} style={{ textAlign: 'center', width: '8em' }} />
			</DataTree>
		</>
	));

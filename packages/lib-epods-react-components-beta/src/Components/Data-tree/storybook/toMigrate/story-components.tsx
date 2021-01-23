import React from 'react';
import { DataTree } from '../../';
import { Column } from 'primereact/column';
import {exampleData} from './exampleData'

export const Demo = () => {
	return (
		<DataTree value={exampleData}>
			<Column field="name" header="Name" expander></Column>
			<Column field="size" header="Size"></Column>
			<Column field="type" header="Type"></Column>
		</DataTree>
	);
};

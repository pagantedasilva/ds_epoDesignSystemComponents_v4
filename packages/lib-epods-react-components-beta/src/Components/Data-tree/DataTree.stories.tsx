import React, { useState, useRef, useEffect } from 'react';

import { DocDataTree as DataTree, IPropTypes } from './DataTreeDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Column } from '../Column';
import { exampleData } from './storybook/toMigrate/exampleData';

export default {
	title: 'Information/DataTree',
	component: DataTree,
	argTypes: {},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the DataTree definition
			},
			description: {
				component: '',
			},
		},
	},
};
const DataTableFilterDemo = (props: any) => {
	const [cars, setCars] = useState([]);
	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);

	useEffect(() => {
		setCars(props.value);
	}, [props.value]);

	return (
		<DataTree
			value={cars}
			selectionMode="checkbox"
			selectionKeys={selectedNodeKeys1}
			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
		>
			<Column field="vin" header="Vin" expander />
			<Column field="year" header="Year" />
			<Column field="brand" header="Brand" />
			<Column field="color" header="Color" />
		</DataTree>
	);
};

export const DataTreeSelectionDemo = (args: IPropTypes) => {
	return <DataTableFilterDemo value={exampleData}></DataTableFilterDemo>;
};

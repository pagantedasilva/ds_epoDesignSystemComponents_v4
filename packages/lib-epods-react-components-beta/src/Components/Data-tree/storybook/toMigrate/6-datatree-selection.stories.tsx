import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';

import { DataTree } from '../../';
import { Column } from '../../../Column';
import {exampleData} from './exampleData'

export default {
	title: 'toMigrate/DataTree',
	component: DataTree,
};

const brands = [
	{ label: 'Audi', value: 'Audi' },
	{ label: 'BMW', value: 'BMW' },
	{ label: 'Fiat', value: 'Fiat' },
	{ label: 'Honda', value: 'Honda' },
	{ label: 'Jaguar', value: 'Jaguar' },
	{ label: 'Mercedes', value: 'Mercedes' },
	{ label: 'Renault', value: 'Renault' },
	{ label: 'VW', value: 'VW' },
	{ label: 'Volvo', value: 'Volvo' },
];

const colors = [
	{ label: 'White', value: 'White' },
	{ label: 'Green', value: 'Green' },
	{ label: 'Silver', value: 'Silver' },
	{ label: 'Black', value: 'Black' },
	{ label: 'Red', value: 'Red' },
	{ label: 'Maroon', value: 'Maroon' },
	{ label: 'Brown', value: 'Brown' },
	{ label: 'Orange', value: 'Orange' },
	{ label: 'Blue', value: 'Blue' },
];
const DataTableFilterDemo = (props: any) => {
	const [cars, setCars] = useState([]);
	const [selectedNodeKey1, setSelectedNodeKey1] = useState<any>(null);
	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);
	const [selectedNodeKeys2, setSelectedNodeKeys2] = useState<any>(null);

	useEffect(() => {
		setCars(props.value);
	}, []);

	return (
		<div>
			<h5>SINGLE</h5>
			<DataTree
				value={cars}
				selectionMode="single"
				selectionKeys={selectedNodeKey1}
				onSelectionChange={(e: any) => setSelectedNodeKey1(e.value)}
			>
				<Column field="vin" header="Vin" expander />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTree>
			<br />
			<h5>Multiple</h5>
			<DataTree
				value={cars}
				selectionMode="multiple"
				selectionKeys={selectedNodeKeys1}
				onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
				metaKeySelection={false}
			>
				<Column field="vin" header="Vin" expander />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTree>
			<br />
			<h5>Checkbox</h5>
			<DataTree
				value={cars}
				selectionMode="checkbox"
				selectionKeys={selectedNodeKeys2}
				onSelectionChange={(e: any) => setSelectedNodeKeys2(e.value)}
			>
				<Column field="vin" header="Vin" expander />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTree>
		</div>
	);
};


storiesOf('ToMigrate/Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree selections', () => (
		<>
			<DataTableFilterDemo value={exampleData}></DataTableFilterDemo>
		</>
	));

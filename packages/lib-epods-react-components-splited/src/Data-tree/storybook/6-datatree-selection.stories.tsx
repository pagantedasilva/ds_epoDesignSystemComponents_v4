import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown } from '../../Dropdown';
import { Input } from '../../Input';
import { Column } from '../../Datatable';
import { DataTree } from '../';
import { engine } from './0-datatree-info.stories';

export default {
	title: 'DataTree',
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

const data = [
	{
		key: '0',
		data: {
			brand: 'VW',
			year: 2012,
			color: 'Orange',
			vin: 'dsad231ff',
		},
		children: [
			{ key: '0-0', data: { brand: 'VW', year: 2010, color: 'Orange', vin: 'd654231ff' } },
			{ key: '0-1', data: { brand: 'VW', year: 2011, color: 'Orange', vin: 'dsad8433f' } },
		],
	},
	{
		key: '1',
		data: { brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
		children: [
			{ key: '1-0', data: { brand: 'Audi', year: 2010, color: 'Orange', vin: 'd654231ff' } },
			{ key: '2-1', data: { brand: 'Audi', year: 2011, color: 'Orange', vin: 'dsad8433f' } },
		],
	},
	{
		key: '2',
		data: { brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
		children: [
			{ key: '2-0', data: { brand: 'Renault', year: 2010, color: 'Orange', vin: 'd654231ff' } },
			{ key: '2-1', data: { brand: 'Renault', year: 2011, color: 'Orange', vin: 'dsad8433f' } },
		],
	},
	{
		key: '3',
		data: { brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
		children: [
			{
				key: '3-0',
				data: { brand: 'BMW', year: 2010, color: 'Orange', vin: 'd654231ff' },
				children: [
					{ key: '3-3', data: { brand: 'BMW', year: 2010, color: 'Orange', vin: 'd654231ff' } },
					{ key: '3-2', data: { brand: 'BMW', year: 2011, color: 'Orange', vin: 'dsad8433f' } },
				],
			},
		],
	},
	{
		key: '4',
		data: { brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
		children: [
			{ key: '4-0', data: { brand: 'Merceder', year: 2010, color: 'Orange', vin: 'd654231ff' } },
			{ key: '4-1', data: { brand: 'Merceder', year: 2011, color: 'Orange', vin: 'dsad8433f' } },
		],
	},
	{ key: '5', data: { brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' } },
	{ key: '6', data: { brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' } },
];

storiesOf('Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree selections', () => (
		<StyletronProvider value={engine}>
			<DataTableFilterDemo value={data}></DataTableFilterDemo>
		</StyletronProvider>
	));

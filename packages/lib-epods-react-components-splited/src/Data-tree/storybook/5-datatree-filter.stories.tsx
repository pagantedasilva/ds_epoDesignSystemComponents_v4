import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown } from '../../Dropdown';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { DataTree } from '../';
import { Column } from '../../Datatable';
import { engine } from './0-datatree-info.stories';

export default {
	title: 'DataTree',
	component: DataTree,
};

const brands = [
	{ label: 'Audi', id: 'Audi' },
	{ label: 'BMW', id: 'BMW' },
	{ label: 'Fiat', id: 'Fiat' },
	{ label: 'Honda', id: 'Honda' },
	{ label: 'Jaguar', id: 'Jaguar' },
	{ label: 'Mercedes', id: 'Mercedes' },
	{ label: 'Ferrari', id: 'Ferrari' },
	{ label: 'Renault', id: 'Renault' },
	{ label: 'VW', id: 'VW' },
	{ label: 'Volvo', id: 'Volvo' },
];

const colors = [
	{ label: 'White', id: 'White' },
	{ label: 'Green', id: 'Green' },
	{ label: 'Silver', id: 'Silver' },
	{ label: 'Black', id: 'Black' },
	{ label: 'Red', id: 'Red' },
	{ label: 'Maroon', id: 'Maroon' },
	{ label: 'Brown', id: 'Brown' },
	{ label: 'Orange', id: 'Orange' },
	{ label: 'Blue', id: 'Blue' },
];
const DataTableFilterDemo = (props: any) => {
	const [cars, setCars] = useState([]);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedBrand, setSelectedBrand] = useState<any>([]);
	const [selectedColors, setSelectedColors] = useState<any>([]);

	const dt = useRef<any>(null);

	useEffect(() => {
		setCars(props.value);
	}, []);

	const onBrandChange = (event: any) => {
		if (event.value.length == 0) {
			dt.current.filter([], 'brand', 'equals');
		} else {
			dt.current.filter(event.value[0].id, 'brand', 'equals');
			setSelectedBrand([event.value[0]]);
		}
	};

	const onColorChange = (event: any) => {
		console.log(event);
		if (event.value.length == 0) {
			console.log('if', dt);
			dt.current.filter([], 'color', 'equals');
		} else {
			console.log('else', dt);
			dt.current.filter(event.value[0].id, 'color', 'equals');
			setSelectedColors([event.value[0]]);
		}
	};

	const header = (
		<div style={{ textAlign: 'left' }}>
			<i className="pi pi-search" style={{ margin: '4px 4px 0 0' }}></i>
			<Input placeholder="Global Search" type="search" onChange={(e: any) => setGlobalFilter(e.target.value)} />
		</div>
	);

	const brandFilter = (
		<Dropdown
			placeholder="Select a Brand"
			value={selectedBrand}
			options={brands}
			onChange={onBrandChange}
			showClear
		/>
	);
	const colorFilter = (
		<Dropdown placeholder="Select Colors" value={selectedColors} options={colors} onChange={onColorChange} />
	);

	return (
		<DataTree
			forwardedRef={dt}
			value={cars}
			header={header}
			globalFilter={globalFilter}
			emptyMessage="No records found"
		>
			<Column field="vin" header="Vin" filter filterPlaceholder="Vin starts with" expander />
			<Column field="year" header="Year" filter filterPlaceholder="Year contains" filterMatchMode="contains" />
			<Column field="brand" header="Brand" filter filterElement={brandFilter} />
			<Column field="color" header="Color" filter filterElement={colorFilter} />
		</DataTree>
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
	.add('DataTree filter', () => (
		<StyletronProvider value={engine}>
			<DataTableFilterDemo value={data}></DataTableFilterDemo>
		</StyletronProvider>
	));

import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';

import { DataTree } from '../../';
import { Column } from '../../../Column';
import { Input } from '../../../Input';
import { Dropdown } from '../../../Dropdown';
import {exampleData} from './exampleData'

export default {
	title: 'toMigrate/DataTree',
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


storiesOf('ToMigrate/Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree filter', () => (
		<>
			<DataTableFilterDemo value={exampleData}></DataTableFilterDemo>
		</>
	));

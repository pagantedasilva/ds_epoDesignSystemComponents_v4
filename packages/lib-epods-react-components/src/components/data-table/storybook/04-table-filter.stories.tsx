import React, { useState, useEffect, useRef } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Input } from '../../..'; // , Column } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './00-table-info.stories';
import { State, Store } from '@sambego/storybook-state';

import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { ProgressBar } from 'primereact/progressbar';
import { Calendar } from 'primereact/calendar';
import { MultiSelect } from 'primereact/multiselect';
import { TabView, TabPanel } from 'primereact/tabview';
// import { CodeHighlight } from '../codehighlight/CodeHighlight';

export default {
	title: 'DataTable',
	component: DataTable,
};

const data = [
	{ brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
	{ brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
	{ brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
	{ brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
	{ brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
	{ brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' },
	{ brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' },
	{ brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
	{ brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
	{ brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
];

const DataTableFilterDemo2 = (props: any) => {
	const [cars, setCars] = useState([]);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedBrand, setSelectedBrand] = useState(null);
	const [selectedColors, setSelectedColors] = useState(null);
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
	const dt = useRef<any>(null);
	let oldData = null;
	useEffect(() => {
		setCars(props.value);
		oldData = { ...props.value };
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const onBrandChange = (event: any) => {
		dt.current.filter(event.value, 'brand', 'equals');
		setSelectedBrand(event.value);
	};
	const onColorChange = (event: any) => {
		dt.current.filter(event.value, 'color', 'in');
		setSelectedColors(event.value);
	};
	const header = (
		<div style={{ textAlign: 'left' }}>
			<i className="pi pi-search" style={{ margin: '4px 4px 0 0' }}></i>
			<InputText
				type="search"
				onInput={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
				placeholder="Global Search"
				size={50}
			/>
		</div>
	);
	const brandFilter = (
		<Dropdown
			style={{ width: '100%' }}
			placeholder="Select a Brand"
			value={selectedBrand}
			options={brands}
			onChange={onBrandChange}
			showClear
		/>
	);
	const colorFilter = (
		<MultiSelect
			style={{ width: '100%' }}
			placeholder="Select Colors"
			value={selectedColors}
			options={colors}
			onChange={onColorChange}
		/>
	);
	return (
		<div>
			<DataTable
				ref={dt}
				value={cars}
				paginator
				rows={10}
				header={header}
				globalFilter={globalFilter}
				emptyMessage="No records found"
			>
				<Column field="vin" header="Vin" filter filterPlaceholder="Vin starts with" />
				<Column
					field="year"
					header="Year"
					filter
					filterPlaceholder="Year contains"
					filterMatchMode="contains"
				/>
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};

storiesOf('Information/DataTable/Examples', module).add('DataTable filter', () => (
	<StyletronProvider value={engine}>
		<>
			<DataTableFilterDemo2 value={data}></DataTableFilterDemo2>
		</>
	</StyletronProvider>
));

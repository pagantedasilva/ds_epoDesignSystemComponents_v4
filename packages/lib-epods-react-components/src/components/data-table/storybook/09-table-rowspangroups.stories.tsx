import React, { useState, useEffect, useRef } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Input, Dropdown, Column } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './00-table-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { MultiSelect } from 'primereact/multiselect';

export default {
	title: 'DataTable',
	component: DataTable,
};

const DataTableHideDemo = (props: any) => {
	const [cars, setCars] = useState([]);

	useEffect(() => {
		setCars(props.value);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const representativeBodyTemplate = (data: any) => {
		return (
			<>
				<span
					style={{
						width: '16px',
						height: '16px',
						background: data.color,
						marginRight: '8px',
						display: 'inline-block',
						borderRadius: '4px',
						opacity: '0.6',
					}}
				></span>
				<span>{data.color}</span>
			</>
		);
	};

	return (
		<div className="card">
			<DataTable
				value={cars}
				rowGroupMode="rowspan"
				groupField="color"
				greyHeader
				sortMode="single"
				sortField="color"
				sortOrder={1}
			>
				<Column
					header="#"
					headerStyle={{ width: '3em' }}
					body={(_data: any, props: any) => props.rowIndex + 1}
				></Column>
				<Column field="color" header="Color" body={representativeBodyTemplate}></Column>
				<Column field="brand" header="Name"></Column>
				<Column field="year" header="Year"></Column>
				<Column field="vin" header="Vin"></Column>
			</DataTable>
		</div>
	);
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

// globalFilter={globalFilter}

storiesOf('Information/DataTable/Examples', module).add('DataTable RowSpan Grouping', () => (
	<StyletronProvider value={engine}>
		<>
			<DataTableHideDemo value={data}></DataTableHideDemo>
		</>
	</StyletronProvider>
));

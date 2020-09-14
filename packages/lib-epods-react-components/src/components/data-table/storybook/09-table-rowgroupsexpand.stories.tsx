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
	const [expandedRowGroups, setexpandedRowGroups] = useState([]);

	useEffect(() => {
		setCars(props.value);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const headerTemplate = (data: any) => {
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
				<span>
					<b>{data.color}</b>
				</span>
			</>
		);
	};

	const footerTemplate = (data: any) => {
		return (
			<>
				<td colSpan={3} style={{ textAlign: 'right' }}>
					<b>Total colors</b>
				</td>
				<td>
					<b>{calculateCarTotal(data.color)}</b>
				</td>
			</>
		);
	};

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

	const onRowGroupExpand = (_event: any) => {
		//toast.show({ severity: 'info', summary: 'Row Group Expanded', detail: 'Value: ' + event.data.color, life: 3000 });
	};

	const onRowGroupCollapse = (_event: any) => {
		//toast.show({ severity: 'success', summary: 'Row Group Collapsed', detail: 'Value: ' + event.data.color, life: 3000 });
	};

	const calculateCarTotal = (name: any) => {
		let total = 0;

		if (cars) {
			cars.map((car: any) => {
				if (car.color === name) {
					total++;
				}
			});
		}

		return total;
	};

	return (
		<div>
			<div className="card">
				<h5>Subheader Grouping</h5>
				<p>Group cars by their representative.</p>
				<DataTable
					value={cars}
					rowGroupMode="subheader"
					groupField="color"
					greyHeader
					sortMode="single"
					sortField="color"
					sortOrder={1}
					rowGroupHeaderTemplate={headerTemplate}
					rowGroupFooterTemplate={footerTemplate}
				>
					<Column field="color" header="Color"></Column>
					<Column field="brand" header="Name"></Column>
					<Column field="year" header="Year"></Column>
					<Column field="vin" header="Vin"></Column>
				</DataTable>
			</div>

			<div className="card">
				<h5>Expandable Row Groups</h5>
				<p>Group cars by their representative.</p>
				<DataTable
					value={cars}
					rowGroupMode="subheader"
					groupField="color"
					greyHeader
					sortMode="single"
					sortField="color"
					sortOrder={1}
					expandableRowGroups
					expandedRows={expandedRowGroups}
					onRowToggle={(e: any) => setexpandedRowGroups(e.data)}
					onRowExpand={onRowGroupExpand}
					onRowCollapse={onRowGroupCollapse}
					rowGroupHeaderTemplate={headerTemplate}
					rowGroupFooterTemplate={footerTemplate}
				>
					<Column field="color" header="Color"></Column>
					<Column field="brand" header="Name"></Column>
					<Column field="year" header="Year"></Column>
					<Column field="vin" header="Vin"></Column>
				</DataTable>
			</div>

			<div className="card">
				<h5>RowSpan Grouping</h5>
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

storiesOf('Information/DataTable/Examples', module).add('DataTable Expandable Row Groups', () => (
	<StyletronProvider value={engine}>
		<>
			<DataTableHideDemo value={data}></DataTableHideDemo>
		</>
	</StyletronProvider>
));

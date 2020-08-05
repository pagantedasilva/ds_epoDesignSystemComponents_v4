import React, { useState, useEffect, useRef } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Input, Dropdown } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-table-' });
import { State, Store } from '@sambego/storybook-state';
import { Column } from 'primereact/column';

export default {
	title: 'DataTable',
	component: DataTable,
};

const dataCars = [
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

const store = new Store({
	data: dataCars,
	expandedRows: null,
});

const rowExpansionTemplate = () => {
	return (
		<div style={{ margin: '8px -0.857em' }}>
			<DataTable value={dataCars} headerStyle={{ display: 'none' }}>
				<Column style={{ width: '3em' }} />
				<Column field="vin" />
				<Column field="year" />
				<Column field="brand" />
				<Column field="color" />
			</DataTable>
		</div>
	);
};

const expandHandler = (e: any) => {
	store.set({ expandedRows: e.data });
};

storiesOf('DataTable', module)
	.addParameters({
		info: { disable: false, propTables: [DataTable], inline: false },
	})
	.add('DataTable expand rows', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<DataTable
							value={state.data}
							expandedRows={state.expandedRows}
							onRowToggle={(e: any) => expandHandler(e)}
							rowExpansionTemplate={rowExpansionTemplate}
							dataKey="vin"
						>
							<Column expander={true} style={{ width: '3em' }} />
							<Column field="vin" header="Vin" />
							<Column field="year" header="Year" />
							<Column field="brand" header="Brand" />
							<Column field="color" header="Color" />
						</DataTable>
					);
				}}
			</State>
		</StyletronProvider>
	));

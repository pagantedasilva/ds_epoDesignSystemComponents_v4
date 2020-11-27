import React, { useState, useEffect, useRef } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Column } from '../';
import {  Button } from '../../Button';
import {  Dropdown } from '../../Dropdown';
import {  Input } from '../../Input';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './00-table-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { MultiSelect } from 'primereact/multiselect';

export default {
	title: 'DataTable',
	component: DataTable,
};

const DataTableHideDemo = (props: any) => {
	const [products, setProducts] = useState([]);

	useEffect(() => {
		setProducts(props.value);
	}, []);

	const paginatorLeft = (
		<>
			<Button theme="secondary" iconBefore="replay" />{' '}
		</>
	);

	return (
		<div>
			<div className="datatable-paginator-demo">
				<DataTable
					value={products}
					paginator
					paginatorLeft={paginatorLeft}
					paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
					currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
					rows={10}
					rowsPerPageOptions={[5, 10, 20]}
				>
					<Column field="vin" header="Vin"></Column>
					<Column field="brand" header="Brand"></Column>
					<Column field="color" header="Color"></Column>
					<Column field="year" header="Year"></Column>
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

// globalFilter={this.state.globalFilter}

storiesOf('Information/DataTable', module).add('DataTable paginator', () => (
	<StyletronProvider value={engine}>
		<>
			<DataTableHideDemo value={data}></DataTableHideDemo>
		</>
	</StyletronProvider>
));

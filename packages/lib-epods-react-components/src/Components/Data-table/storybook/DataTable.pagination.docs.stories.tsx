import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Column } from '../../Column';
import { CarsData, bigCarDataSet } from './mockData/exampleData';

export default {
	title: 'Information/DataTable/Pagination',
	component: DataTable,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
		},
	},
};

export const Basic = () => {
	const dataCars: CarsData[] = bigCarDataSet;

	return (
		<DataTable value={dataCars} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]}>
			<Column field="vin" header="Vin" />
			<Column field="year" header="Year" />
			<Column field="brand" header="Brand" />
			<Column field="color" header="Color" />
		</DataTable>
	);
};

export const Template = () => {
	const dataCars: CarsData[] = bigCarDataSet;

	return (
		<DataTable
			value={dataCars}
			paginator
			rows={5}
			rowsPerPageOptions={[5, 10, 25, 50]}
			tableStyle={{ minWidth: '50rem' }}
			paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
			currentPageReportTemplate="{first} to {last} of {totalRecords}"
		>
			<Column field="vin" header="Vin" />
			<Column field="year" header="Year" />
			<Column field="brand" header="Brand" />
			<Column field="color" header="Color" />
		</DataTable>
	);
};

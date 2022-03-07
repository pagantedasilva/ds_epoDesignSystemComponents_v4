import React, { useRef, useEffect, useState } from 'react';
import { Column } from '../../Column';
import { dataCars, data, leads, sales, scrollData } from '../exampleData';
import { DataTable } from '..';

export default {
	title: 'Information/DataTable/Variants',
	component: DataTable,
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Examples = () => {
	return (
		<>
			<h3>Mini size</h3>
			<p>Property: <code>size = mini</code></p>
			<DataTable value={dataCars} size="mini">
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
			<br />
			<h3>Compact size</h3>
			<p>Property: <code>size = compact</code></p>
			<DataTable value={dataCars} size="compact">
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
			<br />
			<h3>Default size</h3>
			<p>Property: <code>size = default | undefined</code></p>
			<DataTable value={dataCars} >
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
			<h3>Large size</h3>
			<p>Property: <code>size = large</code></p>
			<DataTable value={dataCars} size="large">
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
			<br />
			<h3>Stripped rows</h3>
			<p>Property: <code>stripped: true</code></p>
			<DataTable value={dataCars} stripped>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
			<br />
			<h3>With vertical borders</h3>
			<p>Property: <code>bordered: true</code></p>
			<DataTable value={dataCars} bordered>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</>
	);
};
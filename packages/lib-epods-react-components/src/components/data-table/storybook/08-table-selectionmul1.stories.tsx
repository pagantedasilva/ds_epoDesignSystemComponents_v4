import React, { useState, useEffect } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Feedback as EpoFeedback, Column } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './00-table-info.stories';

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

export const DataTableSelectionDemo = () => {
	const [selectedCar1, setSelectedCar1] = useState(null);
	const [selectedCar2, setSelectedCar2] = useState(null);
	const [selectedCars1, setSelectedCars1] = useState(null);
	const [selectedCars2, setSelectedCars2] = useState(null);
	const [selectedCars3, setSelectedCars3] = useState(null);

	const displaySelection = (data: any) => {
		if (!data || data.length === 0) {
			return <div style={{ textAlign: 'left' }}>No Selection</div>;
		} else {
			if (data instanceof Array)
				return (
					<ul style={{ textAlign: 'left', margin: 0 }}>
						{data.map((car, _i) => (
							<li key={car.vin}>{car.vin + ' - ' + car.year + ' - ' + car.brand + ' - ' + car.color}</li>
						))}
					</ul>
				);
			else
				return (
					<div style={{ textAlign: 'left' }}>
						Selected Car: {data.vin + ' - ' + data.year + ' - ' + data.brand + ' - ' + data.color}
					</div>
				);
		}
	};

	return (
		<div>
			<DataTable
				value={dataCars}
				selectionMode="multiple"
				footer={displaySelection(selectedCars1)}
				selection={selectedCars1}
				onSelectionChange={(e: any) => setSelectedCars1(e.value)}
			>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
			<br />
			<h2>Multiple Selection</h2>
			<p>
				In multiple mode, selection binding should be an array. For touch enabled devices, selection is managed
				by tapping and for other devices metakey or shiftkey are required. Setting metaKeySelection property as
				false enables multiple selection without meta key.
			</p>
		</div>
	);
};

storiesOf('Information/DataTable/Examples', module).add('DataTable Multiple Selection', () => (
	<StyletronProvider value={engine}>
		<DataTableSelectionDemo />
	</StyletronProvider>
));

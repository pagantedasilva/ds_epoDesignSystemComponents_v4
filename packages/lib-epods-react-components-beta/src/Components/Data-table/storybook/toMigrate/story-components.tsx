import React, { useState, useEffect } from 'react';
import { DataTable, Column } from '../../';
import { Button } from '../../../Button';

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

export const DataTableTemplatingDemo = () => {
	const [cars, setCars] = useState([]);

	const colorTemplate = (rowData: any, _column: any) => {
		return <span style={{ color: rowData['color'] }}>{rowData['color']}</span>;
	};

	const brandTemplate = (rowData: any, _column: any) => {
		return <img src={rowData.img} alt={rowData.brand} width="48px" />;
	};

	const actionTemplate = (_rowData: any, _column: any) => {
		return (
			<div>
				<Button iconBefore="more_vert" theme="minimal"></Button>
			</div>
		);
	};

	useEffect(() => {
		setCars(dataCars as []);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const carCount = cars ? cars.length : 0;
	const header = (
		<div
			className="p-clearfix"
			style={{
				display: 'flex',
				flexFlow: 'row nowrap',
				justifyContent: 'space-between',
				alignContent: 'center',
				alignItems: 'center',
			}}
		>
			<div>
				<h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0' }}>List of cars</h3>
			</div>
			<div>
				<Button iconBefore="edit"></Button>
			</div>
		</div>
	);
	const footer = (
		<b>
			{'There are '}
			{carCount}
			{' cars'}
		</b>
	);

	return (
		<div>
			<DataTable value={cars} header={header} footer={footer} greyHeader>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" body={brandTemplate} style={{ textAlign: 'center' }} />
				<Column field="color" header="Color" body={colorTemplate} />
				<Column
					body={actionTemplate}
					style={{ textAlign: 'center', width: '8em' }}
					header={
						<div style={{ display: 'inline-block' }}>
							<Button iconBefore="settings" theme="secondary"></Button>
						</div>
					}
				/>
			</DataTable>
		</div>
	);
};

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
			<h1>DataTable - Selection</h1>
			<p>
				DataTable provides single and multiple selection modes on click of a row. Selected rows are bound to the
				selection property and onRowSelect-onRowUnselect events are provided as optional callbacks. In addition
				built-in radio button and checkbox based selections are available as alternatives.
			</p>

			<h2>Single Selection</h2>
			<p>
				In single mode, a row is selected on click event of a row. If the row is already selected then the row
				gets unselected.
			</p>
			<DataTable
				value={dataCars}
				selectionMode="single"
				footer={displaySelection(selectedCar1)}
				selection={selectedCar1}
				onSelectionChange={(e: any) => setSelectedCar1(e.value)}
			>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>

			<h2>Multiple Selection</h2>
			<p>
				In multiple mode, selection binding should be an array. For touch enabled devices, selection is managed
				by tapping and for other devices metakey or shiftkey are required. Setting metaKeySelection property as
				false enables multiple selection without meta key.
			</p>
			<h4>Multiple Selection with MetaKey</h4>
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

			<h4>Multiple Selection without MetaKey</h4>
			<DataTable
				value={dataCars}
				selectionMode="multiple"
				header="Multiple Selection without MetaKey"
				footer={displaySelection(selectedCars2)}
				selection={selectedCars2}
				onSelectionChange={(e: any) => setSelectedCars2(e.value)}
				style={{ marginTop: '2em' }}
				metaKeySelection={false}
			>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>

			<h2>RadioButton</h2>
			<p>
				Single selection can also be handled using radio buttons by enabling the selectionMode property of
				column as --single--.
			</p>
			<DataTable
				value={dataCars}
				footer={displaySelection(selectedCar2)}
				selection={selectedCar2}
				onSelectionChange={(e: any) => setSelectedCar2(e.value)}
			>
				<Column selectionMode="single" style={{ width: '3em' }} />
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>

			<h2>Checkbox</h2>
			<p>
				Multiple selection can also be handled using checkboxes by enabling the selectionMode property of column
				as --multiple--.
			</p>
			<DataTable
				value={dataCars}
				footer={displaySelection(selectedCars3)}
				selection={selectedCars3}
				onSelectionChange={(e: any) => setSelectedCars3(e.value)}
			>
				<Column selectionMode="multiple" style={{ width: '3em' }} />
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};

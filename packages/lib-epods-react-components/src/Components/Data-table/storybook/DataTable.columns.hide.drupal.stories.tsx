import React from 'react';
import { Column } from '../../Column';
import { useStyletron } from '../../../Themes';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';


export default {
	title: 'Information/DataTable/ColumnsResize',
	component: DataTable,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const Example = () => {
	const [css] = useStyletron();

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
	
	return (
		<div style={{ width: '500px' }}>
			<DataTable value={dataCars} resizableColumns={true} columnResizeMode="fit">
				<Column field="vin" header="Vin" style={{ width: '20%' }} />
				<Column field="year" header="Year" style={{ width: '40%' }} />
				<Column field="brand" header="Brand" style={{ width: '20%' }} />
				<Column field="color" header="Color" className={css({ width: 'auto !important' })} />
			</DataTable>
		</div>
	);
};`
			},
		},
	},
};

export const Example = () => {
	const [css] = useStyletron();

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

	return (
		<div style={{ width: '500px' }}>
			<DataTable value={dataCars} resizableColumns={true} columnResizeMode="fit">
				<Column field="vin" header="Vin" style={{ width: '20%' }} />
				<Column field="year" header="Year" style={{ width: '40%' }} />
				<Column field="brand" header="Brand" style={{ width: '20%' }} />
				<Column field="color" header="Color" className={css({ width: 'auto !important' })} />
			</DataTable>
		</div>
	);
};
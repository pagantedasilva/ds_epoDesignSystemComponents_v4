import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Column, EpoDataTable } from '../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-tabletree-' });
import { State, Store } from '@sambego/storybook-state';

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
];

storiesOf('Doc|Information', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [EpoDataTable],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {			
			const data = [
				{ brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
				{ brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
				{ brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
				{ brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
				{ brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
			];
			return (
				<DataTable value={data}>
					<Column field="vin" header="Vin" />
					<Column field="year" header="Year" />
					<Column field="brand" header="Brand" />
					<Column field="color" header="Color" />
				</DataTable>
			);
		};`,
		},
	})
	.add('DataTable', () => (
		<StyletronProvider value={engine}>
			<DataTable value={data} onClickRow={(e: any) => console.log(e)}>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</StyletronProvider>
	));

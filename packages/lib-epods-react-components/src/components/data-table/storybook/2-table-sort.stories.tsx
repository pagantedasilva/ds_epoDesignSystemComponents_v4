import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Feedback as EpoFeedback } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-table-' });
import { State, Store } from '@sambego/storybook-state';
import { Column } from 'primereact/column';

export default {
	title: 'DataTable',
	component: DataTable,
};

const store = new Store({
	data: [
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
	],
});

storiesOf('DataTable', module)
	.addParameters({
		info: { disable: false, propTables: [DataTable], inline: false },
	})
	.add('DataTable sort', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<DataTable value={state.data}>
							<Column field="vin" header="Vin" sortable={true} />
							<Column field="year" header="Year" sortable={true} />
							<Column field="brand" header="Brand" sortable={true} />
							<Column field="color" header="Color" />
						</DataTable>
					);
				}}
			</State>
		</StyletronProvider>
	));

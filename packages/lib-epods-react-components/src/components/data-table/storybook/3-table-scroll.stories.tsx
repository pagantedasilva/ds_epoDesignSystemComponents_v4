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
		{ brand: 'VW', year: 2012, color: 'Orange' },
		{ brand: 'Audi', year: 2011, color: 'Black' },
		{ brand: 'Renault', year: 2005, color: 'Gray' },
		{ brand: 'BMW', year: 2003, color: 'Blue' },
		{ brand: 'Mercedes', year: 1995, color: 'Orange' },
		{ brand: 'Volvo', year: 2005, color: 'Black' },
		{ brand: 'Honda', year: 2012, color: 'Yellow' },
		{ brand: 'Jaguar', year: 2013, color: 'Orange' },
		{ brand: 'Ford', year: 2000, color: 'Black' },
		{ brand: 'Fiat', year: 2013, color: 'Red' },
		{ brand: 'VW', year: 2012, color: 'Orange' },
		{ brand: 'Audi', year: 2011, color: 'Black' },
		{ brand: 'Renault', year: 2005, color: 'Gray' },
		{ brand: 'BMW', year: 2003, color: 'Blue' },
		{ brand: 'Mercedes', year: 1995, color: 'Orange' },
		{ brand: 'Volvo', year: 2005, color: 'Black' },
		{ brand: 'Honda', year: 2012, color: 'Yellow' },
		{ brand: 'Jaguar', year: 2013, color: 'Orange' },
		{ brand: 'Ford', year: 2000, color: 'Black' },
		{ brand: 'Fiat', year: 2013, color: 'Red' },
		{ brand: 'VW', year: 2012, color: 'Orange' },
		{ brand: 'Audi', year: 2011, color: 'Black' },
		{ brand: 'Renault', year: 2005, color: 'Gray' },
		{ brand: 'BMW', year: 2003, color: 'Blue' },
		{ brand: 'Mercedes', year: 1995, color: 'Orange' },
		{ brand: 'Volvo', year: 2005, color: 'Black' },
		{ brand: 'Honda', year: 2012, color: 'Yellow' },
		{ brand: 'Jaguar', year: 2013, color: 'Orange' },
		{ brand: 'Ford', year: 2000, color: 'Black' },
		{ brand: 'Fiat', year: 2013, color: 'Red' },
		{ brand: 'VW', year: 2012, color: 'Orange' },
		{ brand: 'Audi', year: 2011, color: 'Black' },
		{ brand: 'Renault', year: 2005, color: 'Gray' },
		{ brand: 'BMW', year: 2003, color: 'Blue' },
		{ brand: 'Mercedes', year: 1995, color: 'Orange' },
		{ brand: 'Volvo', year: 2005, color: 'Black' },
		{ brand: 'Honda', year: 2012, color: 'Yellow' },
		{ brand: 'Jaguar', year: 2013, color: 'Orange' },
		{ brand: 'Ford', year: 2000, color: 'Black' },
		{ brand: 'Fiat', year: 2013, color: 'Red' },
	],
});

storiesOf('DataTable', module)
	.addParameters({
		info: { disable: false, propTables: [DataTable], inline: false },
	})
	.add('DataTable scroll', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<DataTable
							header="Horizontal and Vertical"
							value={state.data}
							scrollable={true}
							scrollHeight="200px"
							style={{ marginTop: '30px', width: '600px' }}
						>
							<Column field="year" header="Year" style={{ width: '350px' }} />
							<Column field="brand" header="Brand" style={{ width: '350px' }} />
							<Column field="color" header="Color" style={{ width: '350px' }} />
						</DataTable>
					);
				}}
			</State>
		</StyletronProvider>
	));

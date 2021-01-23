import React from 'react';
import { storiesOf } from '@storybook/react';

import { DataTree } from '../../';
import { Column } from '../../../Column';
import { ColumnGroup } from '../../../Column-group';
import { Row } from '../../../Row';
import {exampleData, exampleData2} from './exampleData'

export default {
	title: 'DataTree',
	component: DataTree,
};

const headerGroup = (
	<ColumnGroup>
		<Row>
			<Column header="Brand" rowSpan={3} />
			<Column header="Sale Rate" colSpan={4} />
		</Row>
		<Row>
			<Column header="Sales" colSpan={2} />
			<Column header="Profits" colSpan={2} />
		</Row>
		<Row>
			<Column header="Last Year" />
			<Column header="This Year" />
			<Column header="Last Year" />
			<Column header="This Year" />
		</Row>
	</ColumnGroup>
);

const footerGroup = (
	<ColumnGroup>
		<Row>
			<Column footer="Totals:" colSpan={3} />
			<Column footer="$506,202" />
			<Column footer="$531,020" />
		</Row>
	</ColumnGroup>
);
storiesOf('Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree col group', () => (
		<>
			<DataTree value={exampleData2} headerColumnGroup={headerGroup} footerColumnGroup={footerGroup}>
				<Column field="brand" expander />
				<Column field="lastYearSale" />
				<Column field="thisYearSale" />
				<Column field="lastYearProfit" />
				<Column field="thisYearProfit" />
			</DataTree>
		</>
	));

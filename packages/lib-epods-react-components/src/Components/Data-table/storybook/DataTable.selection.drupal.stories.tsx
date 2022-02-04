import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '..';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Dropdown } from '../../Dropdown';
import { dataCars, data, leads, sales, scrollData } from '../exampleData';
import { useStyletron } from '../../../Themes';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, Wrapper, Story, PRIMARY_STORY, DocsStory, SourceContainer, Source } from '@storybook/addon-docs/blocks';


export default {
	title: 'Information/DataTable/Selection2',
	component: DataTable,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					{/* <SourceContainer >
						<Source dark language='jsx' code={`export const Basic = () => {}`} />
					</SourceContainer> */}
					<h3>Basic selection</h3>
					<DocsStory withToolbar id="information-datatable-selectionbasic--example" />
					<h3>Selection with radio buttons</h3>
					<DocsStory withToolbar id="information-datatable-selectionradio--example" />
					<h3>Selection with checkboxes</h3>
					<DocsStory withToolbar id="information-datatable-selectioncheckbox--example" />
					<h3>Multiple selection</h3>
					<DocsStory withToolbar id="information-datatable-selectionmultiple--example" />
				</div>
			),
			source: {
				type: 'code',
				code: `export const Example = () => {
...`
			},
		},
	},
};

export const Basic = () => {
	const [selectedCar1, setSelectedCar1] = useState(null);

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
				selectionMode="single"
				footer={displaySelection(selectedCar1)}
				selection={selectedCar1}
				onSelectionChange={(e: any) => setSelectedCar1(e.value)}
				onRowClick={(e: any) => console.log({ ...e.originalEvent.target })}
			>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};

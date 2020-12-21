import React, { useRef, useEffect, useState, ReactNode } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Column, EpoDataTable } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-tabletree-' });
import { Tag } from '../../Tag';
import { Button } from '../../Button';
import { Input } from '../../Input';
import { NestedList } from '../../List-nested';
import { EpoList } from '../../List';
import { Popover } from '../../Popover';
import { Icon } from '../../Icon';
import { PLACEMENT } from 'baseui/popover';
import { Checkbox } from '../../Checkbox';

export default {
	title: 'DataTable',
	component: DataTable,
};

const CHECKBOX = (
	<span style={{ display: 'flex', justifyContent: 'space-between' }}>
		Custom action <Icon icon="navigate_next" />
	</span>
);

const FILE = [{ label: CHECKBOX }, { label: 'SERVER' }];

const DataTableExample = (props: any) => {
	const [items, setItems] = useState([]);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [checkboxChecked, setCheckboxChecked] = useState(false);

	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(props.value);
	}, []);

	const header = (
		<div style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between' }}>
			<h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
			<div style={{ width: '400px', marginLeft: '40px' }}>
				<Input
					placeholder="Global Search"
					iconBefore="search"
					onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
				/>
			</div>
		</div>
	);
	const actionTemplate = () => {
		return (
			<React.Fragment>
				<div>
					<Popover
						placement={PLACEMENT.left}
						returnFocus
						// eslint-disable-next-line jsx-a11y/no-autofocus
						autoFocus
						content={() => (
							<NestedList>
								<EpoList
									items={FILE}
									renderAll
									overrides={{
										List: { style: { width: '350px', overflow: 'auto' } },
										Option: {
											props: {
												getChildMenu: (item: { label: ReactNode }) => {
													if (item.label === CHECKBOX) {
														return (
															<div
																style={{
																	padding: 'var(--epods--space-inset-base-l)',
																}}
															>
																<Checkbox
																	checked={checkboxChecked}
																	onChange={() =>
																		setCheckboxChecked(!checkboxChecked)
																	}
																>
																	Custom action
																</Checkbox>
															</div>
														);
													}
													return undefined;
												},
											},
										},
									}}
								/>
							</NestedList>
						)}
					>
						<Button iconBefore="more_vert" theme="tertiary"></Button>
					</Popover>
				</div>
			</React.Fragment>
		);
	};
	const tagTemplate = (rowData: any) => {
		return (
			<Tag closeable={false} variant={'solid'} kind="neutral">
				{rowData['status']}
			</Tag>
		);
	};

	return (
		<div className="datatable-responsive-demo">
			<div className="card">
				<DataTable
					forwardedRef={dt}
					value={items}
					greyHeader
					header={header}
					globalFilter={globalFilter}
					emptyMessage="No records found"
					className="p-datatable-responsive-demo"
					selection={selectedRows}
					onSelectionChange={(e: any) => setSelectedRows(e.value)}
					selectionMode="multiple"
				>
					<Column field="name" header="Name" sortable={true} />
					<Column field="country" header="Country" sortable={true} />
					<Column field="representative" header="Representative" sortable={true} />
					<Column field="date" header="Date" sortable={true} />
					<Column field="status" header="Status" body={tagTemplate} sortable={true} />
					<Column field="phone" header="Phone" sortable={true} />
					<Column
						body={actionTemplate}
						style={{ textAlign: 'center', width: '8em' }}
						header={
							<div style={{ display: 'inline-block' }}>
								<Button iconBefore="settings" theme="tertiary"></Button>
							</div>
						}
					/>
				</DataTable>
			</div>
		</div>
	);
};

const data = [
	{
		name: 'Sarah Audi',
		country: 'Germany',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Unqualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Evan Audi',
		country: 'Germany',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Qualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Yeter Renault',
		country: 'France',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Unqualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Alex Carroll',
		country: 'Italy',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Unqualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'José Ramirez',
		country: 'Finland',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Qualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Avaline Kori',
		country: 'Belgium',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Qualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Marc Honda',
		country: 'Netherlands',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Unqualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Matt Jaguar',
		country: 'Belgium',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Qualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Zachery Ford',
		country: 'Italy',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Unqualified',
		phone: '+33 93 754 7821',
	},
	{
		name: 'Thomas Fiat',
		country: 'Netherlands',
		representative: 'Albert Ása',
		date: '19.11.2020',
		status: 'Qualified',
		phone: '+33 93 754 7821',
	},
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
			<DataTableExample value={data} />
		</StyletronProvider>
	));

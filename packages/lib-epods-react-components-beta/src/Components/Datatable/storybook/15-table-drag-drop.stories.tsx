import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Column } from '../';
import { Tag } from '../../Tag';
import { Button } from '../../Button';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './00-table-info.stories';
import { Input } from '../../Input';
import { Toast } from 'primereact/toast';

export default {
	title: 'DataTable',
	component: DataTable,
};

const DataTableExample = (props: any) => {
	const [items, setItems] = useState([]);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(props.value);
	}, []);

	const displaySelection = (data: any) => {
		if (!data || data.length === 0) {
			return <div style={{ textAlign: 'left' }}>No Selection</div>;
		} else {
			if (data instanceof Array)
				return (
					<div style={{ textAlign: 'left' }}>
						{data.length + (data.length === 1 ? ' row selected' : ' rows selected')}
					</div>
				);
			else return <div style={{ textAlign: 'left' }}>{data.length + 'row selected'}</div>;
		}
	};
	const header = (
		<>
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					padding: '0 var(--epods--space-inset-base-m) var(--epods--space-inset-base-m)',
					alignItems: 'center',
				}}
			>
				<h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
				<div style={{ width: '400px', marginLeft: '40px' }}>
					<Input
						placeholder="Global Search"
						iconBefore="search"
						onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
					/>
				</div>
			</div>
			<div
				style={{
					display: 'flex',
					borderTop: '1px solid var(--epods--border-color)',
					padding: 'var(--epods--space-inset-base-m) var(--epods--space-inset-base-m) 0',
					alignItems: 'center',
				}}
			>
				{displaySelection(selectedRows)}
				<div style={{ marginLeft: '9px' }}>
					<Button iconBefore="open_in_browser" theme="tertiary">
						Open in browser
					</Button>
				</div>
				<div style={{ marginLeft: '9px' }}>
					<Button iconBefore="get_app" theme="tertiary">
						Download
					</Button>
				</div>
				<div style={{ marginLeft: '9px' }}>
					<Button iconBefore="print" theme="tertiary">
						Print
					</Button>
				</div>
				<div style={{ marginLeft: '9px' }}>
					<Button iconBefore="share" theme="tertiary">
						Share
					</Button>
				</div>
			</div>
		</>
	);
	const onColReorder = () => {
		toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
	};

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};
	const actionTemplate = () => {
		return (
			<div>
				<Button iconBefore="more_vert" theme="tertiary"></Button>
			</div>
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
			<Toast ref={toast}></Toast>
			<div className="card">
				<DataTable
					forwardedRef={dt}
					value={items}
					greyHeader
					header={header}
					globalFilter={globalFilter}
					emptyMessage="No records found"
					className="p-datatable-responsive-demo"
					onSelectionChange={(e: any) => setSelectedRows(e.value)}
					reorderableColumns
					onRowReorder={onRowReorder}
					onColReorder={onColReorder}
				>
					<Column rowReorder style={{ width: '3em', borderRight: 'none' }} />
					<Column field="name" header="Name" sortable={true} style={{ borderLeft: 'none' }} />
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

storiesOf('Information/DataTable', module).add('DataTable drag and drop', () => (
	<StyletronProvider value={engine}>
		<DataTableExample value={data} />
	</StyletronProvider>
));

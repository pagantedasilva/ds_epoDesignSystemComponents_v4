import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Column } from '../';
import { Tag } from '../../Tag';
import { Button } from '../../Button';
import { Dropdown } from '../../Dropdown';
import { Datepicker } from '../../Datepicker';
import { Input } from '../../Input';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './00-table-info.stories';

export default {
	title: 'DataTable',
	component: DataTable,
};

const statuses = [
	{ label: 'Unqualified', id: 'Unqualified' },
	{ label: 'Qualified', id: 'Qualified' },
	{ label: 'New', id: 'New' },
	{ label: 'Negotiation', id: 'Negotiation' },
	{ label: 'Renewal', id: 'Renewal' },
	{ label: 'Proposal', id: 'Proposal' },
];

const DataTableExample = (props: any) => {
	const [items, setItems] = useState([]);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedStatus, setSelectedStatus] = useState<any>(null);
	const [selectedDate, setSelectedDate] = useState([]);
	const [initialised, setInitialised] = useState(false);

	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(props.value);
	}, []);

	/* useEffect(() => {
		setInitialised(true);
		console.log("u :: DATEPICKER CHANGE :: ", dt.current)
	}, [dt.current]); */

	const header = (
		<div style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between' }}>
			<h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
			<div style={{ width: '400px', marginLeft: '40px' }}>
				<Input
					clearable
					placeholder="Global Search"
					iconBefore="search"
					onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
				/>
			</div>
		</div>
	);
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
	const onStatusChange = (event: any) => {
		if (event.value.length == 0) {
			dt.current.filter([], 'status', 'equals');
		} else {
			dt.current.filter(event.value[0].id, 'status', 'equals');
			setSelectedStatus([event.value[0]]);
		}
	};
	const statusFilter = (
		<Dropdown
			placeholder="Select a Status"
			value={selectedStatus}
			options={statuses}
			onChange={onStatusChange}
			clearable
			showClear
		/>
	);
	const formatDate = (date: any) => {
		return date.toLocaleDateString().replace(/\//g, '.');
	};
	const filterDate = (value: any, filter: any) => {
		if (filter === undefined || filter === null) {
			return true;
		}

		if (value === undefined || value === null) {
			return false;
		}
		console.log('isEqual?', value === filter);
		return value === filter;
	};
	const onDateChange = (event: any) => {
		console.log('DATEPICKER CHANGE :: ', JSON.stringify(event.date), event.date, event.date instanceof Date);
		console.log('qwre');
		//if (initialised) {
		if (event.date instanceof Date) {
			const date = formatDate(event.date);
			// setSelectedDate(date);
			dt?.current?.filter(date, 'date', 'custom');
		} else {
			// setSelectedDate([]);
			dt?.current?.filter([], 'date', 'custom');
		}
		//}
	};
	const dateFilter = (
		<Datepicker clearable onChange={(change: any) => onDateChange(change)} onClose={() => console.log('asdf')} />
	);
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
					selectionMode="multiple"
					selection={selectedRows}
					onSelectionChange={(e: any) => setSelectedRows(e.value)}
				>
					<Column selectionMode="multiple" style={{ width: '3em', borderRight: 'none' }} />
					<Column
						field="name"
						header="Name"
						sortable={true}
						filter
						filterPlaceholder="Search by name"
						filterMatchMode="contains"
						style={{ borderLeft: 'none' }}
					/>
					<Column
						field="country"
						header="Country"
						sortable={true}
						filter
						filterPlaceholder="Search by country"
						filterMatchMode="contains"
					/>
					<Column
						field="representative"
						header="Representative"
						sortable={true}
						filter
						filterPlaceholder="Search by name"
						filterMatchMode="contains"
					/>
					<Column
						field="date"
						header="Date"
						sortable={true}
						filter
						filterElement={dateFilter}
						filterFunction={filterDate}
					/>
					<Column
						field="status"
						header="Status"
						body={tagTemplate}
						sortable={true}
						filter
						filterElement={statusFilter}
					/>
					<Column
						field="phone"
						header="Phone"
						sortable={true}
						filter
						filterPlaceholder="Search by phone"
						filterMatchMode="contains"
					/>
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

storiesOf('Information/DataTable', module).add('DataTable column filters', () => (
	<StyletronProvider value={engine}>
		<DataTableExample value={data} />
	</StyletronProvider>
));

import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '../..';
import { Column } from '../../../Column';
import { Button } from '../../../Button';
import { Tag } from '../../../Tag';
import { Input } from '../../../Input';
import { Link } from '../../../Link';
import { Badge } from '../../../Badge';
import { Dropdown } from '../../../Dropdown';
import { dataCars, data, leads, sales, scrollData, statuses } from '../../exampleData';
import { useStyletron } from '../../../../Themes';
import { DataTable } from '../..';
import { playgroundStyles } from '../../../../Utilities/utils/Storybook/Customs';
import { Primary, DocsStory, SourceContainer } from '@storybook/addon-docs/blocks';
import { Datepicker } from '../../../Datepicker';

export default {
	title: 'Information/DataTable',
	component: DataTable,
	argTypes: {
		id: { table: { disable: true } },
		value: { table: { disable: true } },
		header: { table: { disable: true } },
		footer: { table: { disable: true } },
		style: { table: { disable: true } },
		className: { table: { disable: true } },
		tableStyle: { table: { disable: true } },
		tableClassName: { table: { disable: true } },
		paginator: { table: { disable: false } },
		paginatorPosition: { table: { disable: true } },
		alwaysShowPaginator: { table: { disable: false } },
		paginatorTemplate: { table: { disable: false } },
		paginatorLeft: { table: { disable: true } },
		paginatorRight: { table: { disable: true } },
		pageLinkSize: { table: { disable: true } },
		rowsPerPageOptions: { table: { disable: true } },
		currentPageReportTemplate: { table: { disable: true } },
		first: { table: { disable: true } },
		rows: { table: { disable: true } },
		totalRecords: { table: { disable: true } },
		lazy: { table: { disable: true } },
		sortField: { table: { disable: true } },
		sortOrder: { table: { disable: true } },
		multiSortMeta: { table: { disable: true } },
		sortMode: { table: { disable: true } },
		defaultSortOrder: { table: { disable: true } },
		removableSort: { table: { disable: true } },
		emptyMessage: { table: { disable: true } },
		selectionMode: { table: { disable: true } },
		selection: { table: { disable: true } },
		contextMenuSelection: { table: { disable: true } },
		compareSelectionBy: { table: { disable: true } },
		dataKey: { table: { disable: true } },
		metaKeySelection: { table: { disable: true } },
		headerColumnGroup: { table: { disable: true } },
		footerColumnGroup: { table: { disable: true } },
		frozenHeaderColumnGroup: { table: { disable: true } },
		frozenFooterColumnGroup: { table: { disable: true } },
		rowExpansionTemplate: { table: { disable: true } },
		expandedRows: { table: { disable: true } },
		responsive: { table: { disable: true } },
		resizableColumns: { table: { disable: true } },
		columnResizeMode: { table: { disable: true } },
		reorderableColumns: { table: { disable: true } },
		filters: { table: { disable: true } },
		globalFilter: { table: { disable: true } },
		filterLocale: { table: { disable: true } },
		scrollable: { table: { disable: true } },
		scrollHeight: { table: { disable: true } },
		virtualScroll: { table: { disable: true } },
		virtualScrollDelay: { table: { disable: true } },
		virtualRowHeight: { table: { disable: true } },
		frozenWidth: { table: { disable: true } },
		frozenValue: { table: { disable: true } },
		csvSeparator: { table: { disable: true } },
		exportFilename: { table: { disable: true } },
		rowGroupMode: { table: { disable: true } },
		autoLayout: { table: { disable: true } },
		rowClassName: { table: { disable: true } },
		rowGroupHeaderTemplate: { table: { disable: true } },
		rowGroupFooterTemplate: { table: { disable: true } },
		loading: { table: { disable: true } },
		loadingIcon: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		stateKey: { table: { disable: true } },
		stateStorage: { table: { disable: true } },
		editMode: { table: { disable: true } },
		exportFunction: { table: { disable: true } },
		expandableRowGroups: { table: { disable: true } },
		groupField: { table: { disable: true } },
		rowHover: { table: { disable: true } },
		showSelectionElement: { table: { disable: true } },
		showReorderElement: { table: { disable: true } },
		onSelectionChange: { table: { disable: true } },
		onContextMenuSelectionChange: { table: { disable: true } },
		onRowToggle: { table: { disable: true } },
		onColumnResizeEnd: { table: { disable: true } },
		onSort: { table: { disable: true } },
		onPage: { table: { disable: true } },
		onFilter: { table: { disable: true } },
		onVirtualScroll: { table: { disable: true } },
		onRowClick: { table: { disable: true } },
		onRowDoubleClick: { table: { disable: true } },
		onRowSelect: { table: { disable: true } },
		onRowUnselect: { table: { disable: true } },
		onRowExpand: { table: { disable: true } },
		onRowCollapse: { table: { disable: true } },
		onContextMenu: { table: { disable: true } },
		onColReorder: { table: { disable: true } },
		onRowReorder: { table: { disable: true } },
		onValueChange: { table: { disable: true } },
		rowEditorValidator: { table: { disable: true } },
		onRowEditInit: { table: { disable: true } },
		onRowEditSave: { table: { disable: true } },
		onRowEditCancel: { table: { disable: true } },
		customSaveState: { table: { disable: true } },
		customRestoreState: { table: { disable: true } },
		onStateSave: { table: { disable: true } },
		onStateRestore: { table: { disable: true } },
		forwardedRef: { table: { disable: true } },
		stripped: { table: { disable: true } },
		bordered: { table: { disable: true } },
		columns: { table: { disable: true } },
		hideColumns: { table: { disable: true } },
		justifyCenterHeader: { table: { disable: true } },
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Info = (props: any) => {
	return (
		<DataTable value={dataCars} {...props}>
			<Column field="vin" header="Vin" />
			<Column field="year" header="Year" />
			<Column field="brand" header="Brand" />
			<Column field="color" header="Color" />
		</DataTable>
	);
};

const options = [
	{ label: 'AntiqueWhite', id: '#FAEBD7' },
	{ label: 'Aqua', id: '#00FFFF' },
	{ label: 'Aquamarine', id: '#7FFFD4' },
	{ label: 'Azure', id: '#F0FFFF' },
	{ label: 'Beige', id: '#F5F5DC' },
];

export const Default = (props: any) => {
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);

	//const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [value, setValue] = useState<any>([{ label: 'Azure', id: '#F0FFFF' }]);

	const dt = useRef<any>(null);
	const [css] = useStyletron();

	const header = (
		<div className="p-datatable-title p-datatable-divider">
			<h3 style={{ fontWeight: 'bold' }}>Simple table</h3>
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
			<div>
				<Button iconBefore="more_vert" theme="minimal"></Button>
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

	const dropdownTemplate = () => {
		return (
			<Dropdown
				ControlContainerStyle={{ width: '25%' }}
				className={css({ width: '450px' })}
				id="epo-dropdown-97586"
				value={value}
				onChange={params => setValue(params.value)}
				options={options}
			></Dropdown>
		);
	};

	return (
		<div className="datatable-responsive-demo">
			<div className="card">
				<DataTable
					forwardedRef={dt}
					value={leads}
					bordered
					header={header}
					globalFilter={globalFilter}
					emptyMessage="No records found"
					className="p-datatable-responsive-demo"
					selectionMode="multiple"
					selection={selectedRows}
					onSelectionChange={(e: any) => setSelectedRows(e.value)}
				>
					<Column
						field="status"
						header="Status"
						body={dropdownTemplate}
						sortable={true}
						filter
						filterPlaceholder="Dropdown selection"
					/>
					<Column
						field="name"
						header="Name"
						sortable={true}
						filter
						filterPlaceholder="Search by name"
						filterMatchMode="contains"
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
					<Column field="date" header="Date" sortable={true} filter filterPlaceholder="Search by date" />
					<Column
						field="status"
						header="Status"
						body={tagTemplate}
						sortable={true}
						filter
						filterPlaceholder="Search by country"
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
								<Button iconBefore="settings" theme="minimal"></Button>
							</div>
						}
					/>
				</DataTable>
			</div>
		</div>
	);
};

export const Scroll = () => {
	const header = (
		<div className="p-datatable-title p-datatable-divider">
			<h3>Horizontal and Vertical</h3>
		</div>
	);

	return (
		<DataTable header={header} value={scrollData} scrollable={true} scrollHeight="200px" style={{ width: '600px' }}>
			<Column field="year" header="Year" style={{ width: '350px' }} />
			<Column field="brand" header="Brand" style={{ width: '350px' }} />
			<Column field="color" header="Color" style={{ width: '350px' }} />
		</DataTable>
	);
};

export const Filter = () => {
	const [globalFilter] = useState<any>(null);
	const dt = useRef<any>(null);

	return (
		<div>
			<DataTable
				ref={dt}
				value={dataCars}
				paginator
				rowsPerPage={10}
				globalFilter={globalFilter}
				emptyMessage="No records found"
			>
				<Column
					field="year"
					header="Year"
					filter
					filterPlaceholder="Year contains"
					filterMatchMode="contains"
				/>
				<Column
					field="brand"
					filter
					header="Brand"
					filterPlaceholder="Brand contains"
					filterMatchMode="contains"
				/>
				<Column
					field="color"
					filter
					header="Color"
					filterPlaceholder="Color contains"
					filterMatchMode="contains"
				/>
			</DataTable>
		</div>
	);
};

export const Template = () => {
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
		<div className="p-datatable-title p-datatable-divider">
			<h3>List of cars</h3>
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
			<DataTable value={cars} header={header} footer={footer} bordered>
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

export const ResponsiveColumnsWidthWithBoundaries = () => {
	return (
		<div>
			<DataTable value={dataCars} paginator rowsPerPage={10} emptyMessage="No records found" autoLayout>
				<Column
					field="vin"
					header="Vin"
					filter
					filterPlaceholder="Vin starts with"
					style={{ minWidth: '50px' }}
				/>
				<Column
					field="year"
					header="Year"
					filter
					filterPlaceholder="Year contains"
					style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
				/>
				<Column
					field="brand"
					header="Brand"
					filter
					filterPlaceholder="Brand contains"
					style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
				/>
				<Column
					field="color"
					header="Color"
					filter
					filterPlaceholder="Color contains"
					style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
				/>
			</DataTable>
		</div>
	);
};

export const MultipleFilters = (props: any) => {
	const items = leads;
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedStatus, setSelectedStatus] = useState<any>(null);

	const dt = useRef<any>(null);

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
				<Button iconBefore="more_vert" theme="minimal"></Button>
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
			// dt.current.filter([], 'status', 'equals');
		} else {
			// dt.current.filter(event.value[0].id, 'status', 'equals');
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
		return value === filter;
	};
	const onDateChange = (event: any) => {
		if (event.date instanceof Date) {
			const date = formatDate(event.date);
			dt?.current?.filter(date, 'date', 'custom');
		} else {
			dt?.current?.filter([], 'date', 'custom');
		}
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
					bordered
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
								<Button iconBefore="settings" theme="minimal"></Button>
							</div>
						}
					/>
				</DataTable>
			</div>
		</div>
	);
};

export const Actions = (props: any) => {
	const items = leads;
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);

	const dt = useRef<any>(null);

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
					padding: 'var(--epods--space-inset-base-m)',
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
					borderTop: '1px solid var(--epods--color-border)',
					padding: 'var(--epods--space-inset-base-m)',
					alignItems: 'center',
				}}
			>
				{displaySelection(selectedRows)}
				<Button iconBefore="open_in_browser" theme="tertiary">
					Open in browser
				</Button>
				<Button iconBefore="get_app" theme="tertiary">
					Download
				</Button>
				<Button iconBefore="print" theme="tertiary">
					Print
				</Button>
				<Button iconBefore="share" theme="tertiary">
					Share
				</Button>
			</div>
		</>
	);
	const actionTemplate = () => {
		return (
			<div>
				<Button iconBefore="more_vert" theme="minimal"></Button>
			</div>
		);
	};
	const tagTemplate = (rowData: any) => {
		return (
			<Tag closeable={false} kind={rowData.status === 'Qualified' ? 'positive' : 'negative'}>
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
					bordered
					header={header}
					globalFilter={globalFilter}
					emptyMessage="No records found"
					className="p-datatable-responsive-demo"
					selectionMode="multiple"
					selection={selectedRows}
					onSelectionChange={(e: any) => setSelectedRows(e.value)}
				>
					<Column selectionMode="multiple" style={{ width: '3em', borderRight: 'none' }} />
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
								<Button iconBefore="settings" theme="minimal"></Button>
							</div>
						}
					/>
				</DataTable>
			</div>
		</div>
	);
};

const DragAndDropDemo = (props: any) => {
	const [items, setItems] = useState(props.value);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(props.value);
	}, [props.value]);

	const header = (
		<>
			<div className="p-datatable-title p-datatable-divider">
				<h3 style={{ fontWeight: 'bold' }}>Simple table</h3>
				<div style={{ width: '400px', marginLeft: '40px' }}>
					<Input
						placeholder="Global Search"
						iconBefore="search"
						onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
					/>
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
				<Button iconBefore="more_vert" theme="minimal"></Button>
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
			<div className="card">
				<DataTable
					forwardedRef={dt}
					value={items}
					bordered
					header={header}
					globalFilter={globalFilter}
					emptyMessage="No records found"
					className="p-datatable-responsive-demo"
					onSelectionChange={(e: any) => setSelectedRows(e.value)}
					reorderableColumns
					onRowReorder={onRowReorder}
					onColReorder={onColReorder}
				>
					<Column rowReorder style={{ width: '3em' }} />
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
								<Button iconBefore="settings" theme="minimal"></Button>
							</div>
						}
					/>
				</DataTable>
			</div>
		</div>
	);
};

export const DragAndDrop = () => <DragAndDropDemo value={leads} />;

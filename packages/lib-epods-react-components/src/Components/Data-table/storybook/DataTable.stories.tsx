import React, { useRef, useEffect, useState } from 'react';
import { DocDataTable as _DataTable, IPropTypes } from './DataTableDoc';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { data } from '../exampleData';
import { DataTable } from '..';
import { ISmartProps } from '../types';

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
		greyHeader: { table: { disable: true } },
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

export const Info = (args: ISmartProps) => {
	const [items, setItems] = useState([]);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(data);
	}, []);

	const header = (
		<>
			<div className="p-datatable-title p-datatable-divider">
				<h3>Table title</h3>
				<div className="p-datatable-search">
					<Input
						type="search"
						onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
				</div>
			</div>

			<div className="p-datatable-buttons p-datatable-divider flex">
				<h5 className="mr-m"> {selectedRows} Selected</h5>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Link className="mr-m">This is a link</Link>
				<Link className="mr-m">This is a link</Link>
				<Link className="mr-m">This is a link</Link>
			</div>
		</>
	);
	const onColReorder = () => {
		toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
	};

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const tagBodyTemplate = value => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};

	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const linkBodyTemplate = value => {
		return <Link>{value.data.link}</Link>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	const placeholder = 'Placeholder';

	return (
		<DataTable
			ref={dt}
			value={items}
			header={header}
			globalFilter={globalFilter}
			emptyMessage="No records found."
			reorderableColumns
			onSelectionChange={(e: any) => setSelectedRows(e.value)}
			onRowReorder={onRowReorder}
			onColReorder={onColReorder}
			{...args}
		>
			<Column rowReorder style={{ width: '0em' }} />
			<Column
				field="text"
				header="Subtitle"
				body={textBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.text"
				sortField="data.text"
			/>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.tag"
				sortField="data.tag"
			/>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.description"
				sortField="data.description"
			/>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.link"
				sortField="data.link"
			/>
			<Column
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.badge"
				sortField="data.badge"
			/>
			<Column
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.button"
				sortField="data.button"
			/>
		</DataTable>
	);
};

export const BaseWithPaginator = (args: IPropTypes) => {
	const [items, setItems] = useState([]);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(data);
	}, []);

	const header = (
		<>
			<div className="p-datatable-title p-datatable-divider">
				<h3>Table title</h3>
				<div className="p-datatable-search">
					<Input
						type="search"
						onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
				</div>
			</div>

			<div className="p-datatable-buttons p-datatable-divider flex">
				<h5 className="mr-m"> {selectedRows} Selected</h5>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Link className="mr-m">This is a link</Link>
				<Link className="mr-m">This is a link</Link>
				<Link className="mr-m">This is a link</Link>
			</div>
		</>
	);
	const onColReorder = () => {
		toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
	};

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const tagBodyTemplate = value => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};

	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const linkBodyTemplate = value => {
		return <Link>{value.data.link}</Link>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	const placeholder = 'Placeholder';

	return (
		<DataTable
			ref={dt}
			value={items}
			header={header}
			globalFilter={globalFilter}
			emptyMessage="No records found."
			onSelectionChange={(e: any) => setSelectedRows(e.value)}
			reorderableColumns
			paginator
			onRowReorder={onRowReorder}
			onColReorder={onColReorder}
		>
			<Column rowReorder style={{ width: '0em' }} />
			<Column
				field="text"
				header="Subtitle"
				body={textBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.text"
				sortField="data.text"
			/>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.tag"
				sortField="data.tag"
			/>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.description"
				sortField="data.description"
			/>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.link"
				sortField="data.link"
			/>
			<Column
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.badge"
				sortField="data.badge"
			/>
			<Column
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.button"
				sortField="data.button"
			/>
		</DataTable>
	);
};

export const BaseWithToolbarPaginator = (args: IPropTypes) => {
	const [items, setItems] = useState([]);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(data);
	}, []);

	const header = (
		<>
			<div className="p-datatable-title p-datatable-divider">
				<h3>Table title</h3>
				<div className="p-datatable-search">
					<Input
						type="search"
						onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
				</div>
			</div>

			<div className="p-datatable-buttons p-datatable-divider flex">
				<h5 className="mr-m"> {selectedRows} Selected</h5>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Link className="mr-m">This is a link</Link>
				<Link className="mr-m">This is a link</Link>
				<Link className="mr-m">This is a link</Link>
			</div>
		</>
	);
	const onColReorder = () => {
		toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
	};

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const tagBodyTemplate = value => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};

	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const linkBodyTemplate = value => {
		return <Link>{value.data.link}</Link>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	const placeholder = 'Placeholder';

	return (
		<DataTable
			ref={dt}
			value={items}
			header={header}
			globalFilter={globalFilter}
			emptyMessage="No records found."
			onSelectionChange={(e: any) => setSelectedRows(e.value)}
			reorderableColumns
			paginator
			onRowReorder={onRowReorder}
			onColReorder={onColReorder}
			paginatorTemplate="Toolbar"
		>
			<Column rowReorder style={{ width: '0em' }} />
			<Column
				field="text"
				header="Subtitle"
				body={textBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.text"
				sortField="data.text"
			/>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.tag"
				sortField="data.tag"
			/>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.description"
				sortField="data.description"
			/>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.link"
				sortField="data.link"
			/>
			<Column
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.badge"
				sortField="data.badge"
			/>
			<Column
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
				filterField="data.button"
				sortField="data.button"
			/>
		</DataTable>
	);
};

const _data = [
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

const DataTableFilterDemo2 = (props: any) => {
	const [cars, setCars] = useState([]);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedBrand, setSelectedBrand] = useState(null);
	const [selectedColors, setSelectedColors] = useState(null);
	const brands = [
		{ label: 'Audi', value: 'Audi' },
		{ label: 'BMW', value: 'BMW' },
		{ label: 'Fiat', value: 'Fiat' },
		{ label: 'Honda', value: 'Honda' },
		{ label: 'Jaguar', value: 'Jaguar' },
		{ label: 'Mercedes', value: 'Mercedes' },
		{ label: 'Renault', value: 'Renault' },
		{ label: 'VW', value: 'VW' },
		{ label: 'Volvo', value: 'Volvo' },
	];
	const colors = [
		{ label: 'White', value: 'White' },
		{ label: 'Green', value: 'Green' },
		{ label: 'Silver', value: 'Silver' },
		{ label: 'Black', value: 'Black' },
		{ label: 'Red', value: 'Red' },
		{ label: 'Maroon', value: 'Maroon' },
		{ label: 'Brown', value: 'Brown' },
		{ label: 'Orange', value: 'Orange' },
		{ label: 'Blue', value: 'Blue' },
	];
	const dt = useRef<any>(null);
	let oldData = null;
	useEffect(() => {
		setCars(props.value);
		oldData = { ...props.value };
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	return (
		<div>
			<DataTable
				ref={dt}
				value={cars}
				paginator
				rowsPerPage={10}
				globalFilter={globalFilter}
				emptyMessage="No records found"
			>
				<Column field="vin" header="Vin" filter filterPlaceholder="Vin starts with" />
				<Column
					field="year"
					header="Year"
					filter
					filterPlaceholder="Year contains"
					filterMatchMode="contains"
				/>
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};

export const DataTableFilter = () => <DataTableFilterDemo2 value={_data}></DataTableFilterDemo2>;

export const DataTableReponsiveColumnsWidthWithBoundaries = () => {
	const [cars] = useState([]);
	return (
		<div>
			<DataTable value={cars} paginator rowsPerPage={10} emptyMessage="No records found" autoLayout>
				<Column
					field="vin"
					header="Vin"
					filter
					filterPlaceholder="Vin starts with"
					style={{ minWidth: '5rem' }}
				/>
				<Column
					field="year"
					header="Year"
					filter
					filterPlaceholder="Year contains"
					style={{ width: '15rem', minWidth: '10rem', maxWidth: '100%' }}
				/>
				<Column
					field="brand"
					header="Brand"
					filter
					style={{ width: '15rem', minWidth: '10rem', maxWidth: '100%' }}
				/>
				<Column
					field="color"
					header="Color"
					filter
					style={{ width: '15rem', minWidth: '10rem', maxWidth: '100%' }}
				/>
			</DataTable>
		</div>
	);
};

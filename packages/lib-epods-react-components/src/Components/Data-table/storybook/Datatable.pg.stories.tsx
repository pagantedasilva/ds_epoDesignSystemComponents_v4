import React, { useRef, useEffect, useState, createRef } from 'react';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { data } from '../../Data-tree/exampleData';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from 'primereact/multiselect';
import { DataTable, DataTableProps } from '..';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
	title: 'Drupal/Information/Datatable',
	component: DataTable,
	argTypes: {
		id: { table: { disable: true } },
		value: { table: { disable: true } },
		//header: { table: { disable: true } },
		//footer: { table: { disable: true } },
		style: { table: { disable: true } },
		className: { table: { disable: true } },
		tableStyle: { table: { disable: true } },
		tableClassName: { table: { disable: true } },
		paginator: { table: { disable: true } },
		paginatorPosition: { table: { disable: true } },
		alwaysShowPaginator: { table: { disable: true } },
		paginatorTemplate: { table: { disable: true } },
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
		header: { table: { category: 'Layout properties' }, type: 'boolean' },
		footer: { table: { category: 'Layout properties' }, type: 'boolean' },
		sortable: { table: { category: 'Column properties' }, type: 'boolean' },
		filter: { table: { category: 'Column properties' }, type: 'boolean' },
		reordenable: { table: { disable: 'Column properties' }, type: 'boolean' },
		size: { table: { disable: true, category: 'Layout' }, type: 'select', options: ['compact', 'default'] },
	},
	parameters: {
		docs: {
			source: {
				// TODO: need to make a decission abou this
				type: 'code', // It shows all code of story not only the button definition
				code: `export const Example = (args: IExamplePros) => {
	const [items, setItems] = useState([]);
	const [globalFilterValue, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = createRef();

	useEffect(() => {
		setItems(data);
	}, []);

	const headerBar = (
		<>
			<div className="p-datatable-title p-datatable-divider">
				<h3>Table title</h3>
				<div className="p-datatable-search">
					<Input
						type="search"
						onChange={(e: any) => {
							setGlobalFilter((e.target as HTMLInputElement).value);
						}}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
				</div>
			</div>
		</>
	);

	const footerBar = <h6>Showing 4 items</h6>;

	const onColReorder = () => {
		toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
	};

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return (
			<Button onClick={() => console.log(dt)} theme="tertiary">
				{value.data.button}
			</Button>
		);
	};

	const placeholder = 'Placeholder';

	return (
		<div style={{ height: '350px' }}>
			<DataTable
				{...args}
				header={args.header && headerBar}
				footer={args.footer && footerBar}
				ref={dt}
				value={items}
				emptyMessage="No records found."
				onColReorder={onColReorder}
				globalFilter={globalFilterValue}
				onRowReorder={onRowReorder}
			>
				{args.reordenable && <Column rowReorder style={{ width: '0em', paddingRight: '0' }} />}

				<Column
					field="text"
					header="Subtitle"
					body={textBodyTemplate}
					sortable={args.sortable}
					sortField="data.text"
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.text"
				/>
				<Column
					field="description"
					header="Subtitle"
					body={descriptionBodyTemplate}
					sortable={args.sortable}
					sortField="data.description"
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.tag"
				/>
				<Column
					field="badge"
					header="Subtitle"
					body={badgeBodyTemplate}
					sortable={args.sortable}
					sortField="data.badge"
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.badge"
				/>
				<Column
					field="button"
					header="Subtitle"
					body={buttonBodyTemplate}
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.button"
				/>
			</DataTable>
		</div>
	);
};`,
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlagroundLite = (args: any) => {
	const [items, setItems] = useState([]);
	const [globalFilterValue, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = createRef();

	useEffect(() => {
		setItems(data);
	}, []);

	const headerBar = (
		<>
			<div className="p-datatable-title p-datatable-divider">
				<h3>Table title</h3>
				<div className="p-datatable-search">
					<Input
						type="search"
						onChange={(e: any) => {
							setGlobalFilter((e.target as HTMLInputElement).value);
						}}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
				</div>
			</div>
		</>
	);

	const footerBar = <h6>Showing 4 items</h6>;

	const onColReorder = () => {
		toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
	};

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return (
			<Button onClick={() => console.log(dt)} theme="tertiary">
				{value.data.button}
			</Button>
		);
	};

	const placeholder = 'Placeholder';

	return (
		<div style={{ height: '350px' }}>
			<DataTable
				{...args}
				header={args.header && headerBar}
				footer={args.footer && footerBar}
				ref={dt}
				value={items}
				emptyMessage="No records found."
				onColReorder={onColReorder}
				globalFilter={globalFilterValue}
				onRowReorder={onRowReorder}
			>
				{args.reordenable && <Column rowReorder style={{ width: '0em', paddingRight: '0' }} />}

				<Column
					field="text"
					header="Subtitle"
					body={textBodyTemplate}
					sortable={args.sortable}
					sortField="data.text"
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.text"
				/>
				<Column
					field="description"
					header="Subtitle"
					body={descriptionBodyTemplate}
					sortable={args.sortable}
					sortField="data.description"
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.tag"
				/>
				<Column
					field="badge"
					header="Subtitle"
					body={badgeBodyTemplate}
					sortable={args.sortable}
					sortField="data.badge"
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.badge"
				/>
				<Column
					field="button"
					header="Subtitle"
					body={buttonBodyTemplate}
					filterPlaceholder={placeholder}
					filter={args.filter}
					filterMatchMode="contains"
					filterField="data.button"
				/>
			</DataTable>
		</div>
	);
};

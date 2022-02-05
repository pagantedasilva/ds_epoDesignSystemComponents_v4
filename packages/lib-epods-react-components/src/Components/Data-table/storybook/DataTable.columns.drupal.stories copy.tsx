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
import { Primary, DocsStory, SourceContainer } from '@storybook/addon-docs/blocks';

export default {
	title: 'Information/DataTable',
	component: DataTable,
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};


const options = [
	{ label: 'AntiqueWhite', id: '#FAEBD7' },
	{ label: 'Aqua', id: '#00FFFF' },
	{ label: 'Aquamarine', id: '#7FFFD4' },
	{ label: 'Azure', id: '#F0FFFF' },
	{ label: 'Beige', id: '#F5F5DC' },
];


// export const Sizes = (props: any) => {
// 	return (
// 		<>
// 			<DataTable value={dataCars} greyHeader header="Small Table" className="p-datatable-sm">
// 				<Column field="vin" header="Vin" />
// 				<Column field="year" header="Year" />
// 				<Column field="brand" header="Brand" />
// 				<Column field="color" header="Color" />
// 			</DataTable>
// 			<br />
// 			<DataTable value={dataCars} greyHeader header="Normal Table">
// 				<Column field="vin" header="Vin" />
// 				<Column field="year" header="Year" />
// 				<Column field="brand" header="Brand" />
// 				<Column field="color" header="Color" />
// 			</DataTable>
// 			<br />
// 			<DataTable value={dataCars} greyHeader header="Large Table" className="p-datatable-lg">
// 				<Column field="vin" header="Vin" />
// 				<Column field="year" header="Year" />
// 				<Column field="brand" header="Brand" />
// 				<Column field="color" header="Color" />
// 			</DataTable>
// 		</>
// 	);
// };

// export const Variants = (props: any) => {
// 	return (
// 		<>
// 			<DataTable value={dataCars} greyHeader>
// 				<Column field="vin" header="Vin" />
// 				<Column field="year" header="Year" />
// 				<Column field="brand" header="Brand" />
// 				<Column field="color" header="Color" />
// 			</DataTable>
// 			<br />
// 			<DataTable value={dataCars} greyHeader stripped>
// 				<Column field="vin" header="Vin" />
// 				<Column field="year" header="Year" />
// 				<Column field="brand" header="Brand" />
// 				<Column field="color" header="Color" />
// 			</DataTable>
// 			<br />
// 			<DataTable value={dataCars} greyHeader stripped justifyCenterHeader>
// 				<Column field="vin" header="Vin" />
// 				<Column field="year" header="Year" />
// 				<Column field="brand" header="Brand" />
// 				<Column field="color" header="Color" />
// 			</DataTable>
// 		</>
// 	);
// };



export const Resize = () => {
	const [css] = useStyletron();
	return (
		<div style={{ width: '500px' }}>
			<DataTable value={dataCars} resizableColumns={true} columnResizeMode="fit">
				<Column field="vin" header="Vin" style={{ width: '20%' }} />
				<Column field="year" header="Year" style={{ width: '40%' }} />
				<Column field="brand" header="Brand" style={{ width: '20%' }} />
				<Column field="color" header="Color" className={css({ width: 'auto !important' })} />
			</DataTable>
		</div>
	);
};
/* 
export const Expand = () => {
	const [expandedRows, setExpandedRows] = useState();
	const expandHandler = (e: any) => {
		setExpandedRows(e.data);
	};

	const rowExpansionTemplate = () => {
		return (
			<div style={{ margin: 'var(--epods--space-inset-xs)' }}>
				<DataTable value={dataCars}>
					<Column style={{ width: '3em' }} />
					<Column field="vin" />
					<Column field="year" />
					<Column field="brand" />
					<Column field="color" />
				</DataTable>
			</div>
		);
	};

	return (
		<DataTable
			value={dataCars}
			expandedRows={expandedRows}
			onRowToggle={(e: any) => expandHandler(e)}
			rowExpansionTemplate={rowExpansionTemplate}
			dataKey="vin"
		>
			<Column expander={true} style={{ width: '3em' }} />
			<Column field="vin" header="Vin" />
			<Column field="year" header="Year" />
			<Column field="brand" header="Brand" />
			<Column field="color" header="Color" />
		</DataTable>
	);
}; */


export const ColumnGroups = (props: any) => {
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
	return (
		<div>
			<DataTable value={sales} headerColumnGroup={headerGroup} footerColumnGroup={footerGroup}>
				<Column field="brand" />
				<Column field="lastYearSale" />
				<Column field="thisYearSale" />
				<Column field="lastYearProfit" />
				<Column field="thisYearProfit" />
			</DataTable>
		</div>
	);
};

export const DynamicColumns = () => {
	const columns = [
		{ field: 'brand', header: 'Brand' },
		{ field: 'year', header: 'Year' },
		{ field: 'color', header: 'Color' },
	];

	return (
		<DataTable value={dataCars} greyHeader columns={columns}>
			<Column field="vin" header="Code" />
		</DataTable>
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

export const Hiding = (props: any) => {
	const columns = [
		{ field: 'brand', header: 'Brand' },
		{ field: 'year', header: 'Year' },
		{ field: 'color', header: 'Color' },
	];

	return (
		<div>
			<div className="card">
				<DataTable value={dataCars} hideColumns={'header'} greyHeader columns={columns}>
					<Column field="vin" header="Code" />
				</DataTable>
			</div>
		</div>
	);
};

export const RowGroups = (props: any) => {
	const cars = dataCars;

	const calculateCarTotal = (name: any) => {
		let total = 0;

		if (cars) {
			cars.map((car: any) => {
				if (car.color === name) {
					total++;
				}
			});
		}

		return total;
	};

	const headerTemplate = (data: any) => {
		return (
			<>
				<span
					style={{
						width: '16px',
						height: '16px',
						backgroundColor: data.color,
						marginRight: '8px',
						display: 'inline-block',
						borderRadius: '4px',
						opacity: '0.6',
					}}
				></span>
				<span>
					<b>{data.color}</b>
				</span>
			</>
		);
	};

	const footerTemplate = (data: any) => {
		return (
			<>
				<td colSpan={3} style={{ textAlign: 'right' }}>
					<b>Total colors</b>
				</td>
				<td>
					<b>{calculateCarTotal(data.color)}</b>
				</td>
			</>
		);
	};

	return (
		<div>
			<div className="card">
				<DataTable
					value={cars}
					rowGroupMode="subheader"
					groupField="color"
					greyHeader
					sortMode="single"
					sortField="color"
					sortOrder={1}
					rowGroupHeaderTemplate={headerTemplate}
					rowGroupFooterTemplate={footerTemplate}
				>
					<Column field="color" header="Color"></Column>
					<Column field="brand" header="Name"></Column>
					<Column field="year" header="Year"></Column>
					<Column field="vin" header="Vin"></Column>
				</DataTable>
			</div>
		</div>
	);
};

export const RowGroupsExpand = (props: any) => {
	const cars = dataCars;

	const [expandedRowGroups, setExpandedRowGroups] = useState([]);

	const headerTemplate = (data: any) => {
		return (
			<>
				<span
					style={{
						width: '16px',
						height: '16px',
						backgroundColor: data.color,
						marginRight: '8px',
						display: 'inline-block',
						borderRadius: '4px',
						opacity: '0.6',
					}}
				></span>
				<span>
					<b>{data.color}</b>
				</span>
			</>
		);
	};

	const calculateCarTotal = (name: any) => {
		let total = 0;

		if (cars) {
			cars.map((car: any) => {
				if (car.color === name) {
					total++;
				}
			});
		}

		return total;
	};

	const footerTemplate = (data: any) => {
		return (
			<>
				<td colSpan={3} style={{ textAlign: 'right' }}>
					<b>Total colors</b>
				</td>
				<td>
					<b>{calculateCarTotal(data.color)}</b>
				</td>
			</>
		);
	};

	const onRowGroupExpand = (_event: any) => { };

	const onRowGroupCollapse = (_event: any) => { };

	return (
		<div className="card">
			<DataTable
				value={cars}
				rowGroupMode="subheader"
				groupField="color"
				greyHeader
				sortMode="single"
				sortField="color"
				sortOrder={1}
				expandableRowGroups
				expandedRows={expandedRowGroups}
				onRowToggle={(e: any) => setExpandedRowGroups(e.data)}
				onRowExpand={onRowGroupExpand}
				onRowCollapse={onRowGroupCollapse}
				rowGroupHeaderTemplate={headerTemplate}
				rowGroupFooterTemplate={footerTemplate}
			>
				<Column field="color" header="Color"></Column>
				<Column field="brand" header="Name"></Column>
				<Column field="year" header="Year"></Column>
				<Column field="vin" header="Vin"></Column>
			</DataTable>
		</div>
	);
};

export const RowSpanGroups = (props: any) => {
	const cars = dataCars;

	const representativeBodyTemplate = (data: any) => {
		return (
			<>
				<span
					style={{
						width: '16px',
						height: '16px',
						backgroundColor: data.color,
						marginRight: '8px',
						display: 'inline-block',
						borderRadius: '4px',
						opacity: '0.6',
					}}
				></span>
				<span>{data.color}</span>
			</>
		);
	};

	return (
		<div className="card">
			<DataTable
				value={cars}
				rowGroupMode="rowspan"
				groupField="color"
				greyHeader
				sortMode="single"
				sortField="color"
				sortOrder={1}
			>
				<Column
					header="#"
					headerStyle={{ width: '3em' }}
					body={(_data: any, props: any) => props.rowIndex + 1}
				></Column>
				<Column field="color" header="Color" body={representativeBodyTemplate}></Column>
				<Column field="brand" header="Name"></Column>
				<Column field="year" header="Year"></Column>
				<Column field="vin" header="Vin"></Column>
			</DataTable>
		</div>
	);
};

export const Export = (props: any) => {
	const cars = dataCars;
	const dt = useRef<any>(null);

	const onExport = () => {
		dt.current.exportCSV();
	};

	const header = (
		<div style={{ textAlign: 'left' }}>
			<Button className="mr-s" iconAfter="file_download" text="Export" theme="toggle" onClick={onExport}></Button>
		</div>
	);

	return (
		<div>
			<div className="card">
				<DataTable value={cars} header={header} ref={dt}>
					<Column field="vin" header="Vin"></Column>
					<Column field="brand" header="Brand"></Column>
					<Column field="color" header="Color"></Column>
					<Column field="year" header="Year"></Column>
				</DataTable>
			</div>
		</div>
	);
};

/* export const Paginator = (args: IPropTypes) => {
	const [items, setItems] = useState<any>([]);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedRows, setSelectedRows] = useState(null);
	const toast = useRef<any>(null);
	const dt = useRef<any>(null);

	console.log('selectedRows', selectedRows);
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
			{!!selectedRows && (
				<div className="p-datatable-buttons p-datatable-divider flex">
					<h5 className="mr-m"> {selectedRows?.data?.title} Selected</h5>
				</div>
			)}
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
			selectionMode="single"
			selection={selectedRows}
			reorderableColumns
			paginator
			onRowReorder={onRowReorder}
			onColReorder={onColReorder}
		>
			<Column rowReorder style={{ width: '0em', paddingRight: '0' }} />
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
}; */

// export const MultipleFilters = (props: any) => {
// 	const items = leads;
// 	const [selectedRows, setSelectedRows] = useState(null);
// 	const [globalFilter, setGlobalFilter] = useState<any>(null);
// 	const [selectedStatus, setSelectedStatus] = useState<any>(null);

// 	const dt = useRef<any>(null);

// 	const header = (
// 		<div style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between' }}>
// 			<h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
// 			<div style={{ width: '400px', marginLeft: '40px' }}>
// 				<Input
// 					clearable
// 					placeholder="Global Search"
// 					iconBefore="search"
// 					onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
// 				/>
// 			</div>
// 		</div>
// 	);
// 	const actionTemplate = () => {
// 		return (
// 			<div>
// 				<Button iconBefore="more_vert" theme="minimal"></Button>
// 			</div>
// 		);
// 	};
// 	const tagTemplate = (rowData: any) => {
// 		return (
// 			<Tag closeable={false} variant={'solid'} kind="neutral">
// 				{rowData['status']}
// 			</Tag>
// 		);
// 	};
// 	const onStatusChange = (event: any) => {
// 		if (event.value.length == 0) {
// 			// dt.current.filter([], 'status', 'equals');
// 		} else {
// 			// dt.current.filter(event.value[0].id, 'status', 'equals');
// 			setSelectedStatus([event.value[0]]);
// 		}
// 	};
// 	const statusFilter = (
// 		<Dropdown
// 			placeholder="Select a Status"
// 			value={selectedStatus}
// 			options={statuses}
// 			onChange={onStatusChange}
// 			clearable
// 		/>
// 	);
// 	const formatDate = (date: any) => {
// 		return date.toLocaleDateString().replace(/\//g, '.');
// 	};
// 	const filterDate = (value: any, filter: any) => {
// 		if (filter === undefined || filter === null) {
// 			return true;
// 		}

// 		if (value === undefined || value === null) {
// 			return false;
// 		}
// 		return value === filter;
// 	};
// 	const onDateChange = (event: any) => {
// 		if (event.date instanceof Date) {
// 			const date = formatDate(event.date);
// 			dt?.current?.filter(date, 'date', 'custom');
// 		} else {
// 			dt?.current?.filter([], 'date', 'custom');
// 		}
// 	};
// 	const dateFilter = (
// 		<Datepicker clearable onChange={(change: any) => onDateChange(change)} onClose={() => console.log('asdf')} />
// 	);
// 	return (
// 		<div className="datatable-responsive-demo">
// 			<div className="card">
// 				<DataTable
// 					forwardedRef={dt}
// 					value={items}
// 					greyHeader
// 					header={header}
// 					globalFilter={globalFilter}
// 					emptyMessage="No records found"
// 					className="p-datatable-responsive-demo"
// 					selectionMode="multiple"
// 					selection={selectedRows}
// 					onSelectionChange={(e: any) => setSelectedRows(e.value)}
// 				>
// 					<Column selectionMode="multiple" style={{ width: '3em', borderRight: 'none' }} />
// 					<Column
// 						field="name"
// 						header="Name"
// 						sortable={true}
// 						filter
// 						filterPlaceholder="Search by name"
// 						filterMatchMode="contains"
// 						style={{ borderLeft: 'none' }}
// 					/>
// 					<Column
// 						field="country"
// 						header="Country"
// 						sortable={true}
// 						filter
// 						filterPlaceholder="Search by country"
// 						filterMatchMode="contains"
// 					/>
// 					<Column
// 						field="representative"
// 						header="Representative"
// 						sortable={true}
// 						filter
// 						filterPlaceholder="Search by name"
// 						filterMatchMode="contains"
// 					/>
// 					<Column
// 						field="date"
// 						header="Date"
// 						sortable={true}
// 						filter
// 						filterElement={dateFilter}
// 						filterFunction={filterDate}
// 					/>
// 					<Column
// 						field="status"
// 						header="Status"
// 						body={tagTemplate}
// 						sortable={true}
// 						filter
// 						filterElement={statusFilter}
// 					/>
// 					<Column
// 						field="phone"
// 						header="Phone"
// 						sortable={true}
// 						filter
// 						filterPlaceholder="Search by phone"
// 						filterMatchMode="contains"
// 					/>
// 					<Column
// 						body={actionTemplate}
// 						style={{ textAlign: 'center', width: '8em' }}
// 						header={
// 							<div style={{ display: 'inline-block' }}>
// 								<Button iconBefore="settings" theme="minimal"></Button>
// 							</div>
// 						}
// 					/>
// 				</DataTable>
// 			</div>
// 		</div>
// 	);
// };

// export const Actions = (props: any) => {
// 	const items = leads;
// 	const [selectedRows, setSelectedRows] = useState(null);
// 	const [globalFilter, setGlobalFilter] = useState<any>(null);

// 	const dt = useRef<any>(null);

// 	const displaySelection = (data: any) => {
// 		if (!data || data.length === 0) {
// 			return <div style={{ textAlign: 'left' }}>No Selection</div>;
// 		} else {
// 			if (data instanceof Array)
// 				return (
// 					<div style={{ textAlign: 'left' }}>
// 						{data.length + (data.length === 1 ? ' row selected' : ' rows selected')}
// 					</div>
// 				);
// 			else return <div style={{ textAlign: 'left' }}>{data.length + 'row selected'}</div>;
// 		}
// 	};
// 	const header = (
// 		<>
// 			<div
// 				style={{
// 					display: 'flex',
// 					justifyContent: 'space-between',
// 					padding: 'var(--epods--space-inset-base-m)',
// 					alignItems: 'center',
// 				}}
// 			>
// 				<h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
// 				<div style={{ width: '400px', marginLeft: '40px' }}>
// 					<Input
// 						placeholder="Global Search"
// 						iconBefore="search"
// 						onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
// 					/>
// 				</div>
// 			</div>
// 			<div
// 				style={{
// 					display: 'flex',
// 					borderTop: '1px solid var(--epods--color-border)',
// 					padding: 'var(--epods--space-inset-base-m)',
// 					alignItems: 'center',
// 				}}
// 			>
// 				{displaySelection(selectedRows)}
// 				<Button iconBefore="open_in_browser" theme="tertiary">
// 					Open in browser
// 				</Button>
// 				<Button iconBefore="get_app" theme="tertiary">
// 					Download
// 				</Button>
// 				<Button iconBefore="print" theme="tertiary">
// 					Print
// 				</Button>
// 				<Button iconBefore="share" theme="tertiary">
// 					Share
// 				</Button>
// 			</div>
// 		</>
// 	);
// 	const actionTemplate = () => {
// 		return (
// 			<div>
// 				<Button iconBefore="more_vert" theme="minimal"></Button>
// 			</div>
// 		);
// 	};
// 	const tagTemplate = (rowData: any) => {
// 		return (
// 			<Tag closeable={false} kind={rowData.status === 'Qualified' ? 'positive' : 'negative'}>
// 				{rowData['status']}
// 			</Tag>
// 		);
// 	};
// 	return (
// 		<div className="datatable-responsive-demo">
// 			<div className="card">
// 				<DataTable
// 					forwardedRef={dt}
// 					value={items}
// 					greyHeader
// 					header={header}
// 					globalFilter={globalFilter}
// 					emptyMessage="No records found"
// 					className="p-datatable-responsive-demo"
// 					selectionMode="multiple"
// 					selection={selectedRows}
// 					onSelectionChange={(e: any) => setSelectedRows(e.value)}
// 				>
// 					<Column selectionMode="multiple" style={{ width: '3em', borderRight: 'none' }} />
// 					<Column field="name" header="Name" sortable={true} style={{ borderLeft: 'none' }} />
// 					<Column field="country" header="Country" sortable={true} />
// 					<Column field="representative" header="Representative" sortable={true} />
// 					<Column field="date" header="Date" sortable={true} />
// 					<Column field="status" header="Status" body={tagTemplate} sortable={true} />
// 					<Column field="phone" header="Phone" sortable={true} />
// 					<Column
// 						body={actionTemplate}
// 						style={{ textAlign: 'center', width: '8em' }}
// 						header={
// 							<div style={{ display: 'inline-block' }}>
// 								<Button iconBefore="settings" theme="minimal"></Button>
// 							</div>
// 						}
// 					/>
// 				</DataTable>
// 			</div>
// 		</div>
// 	);
// };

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

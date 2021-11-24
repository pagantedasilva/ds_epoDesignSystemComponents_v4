import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '..';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { data } from '../exampleData';
import { DataTable } from '..';
import { Dropdown } from '../../Dropdown';
import { Datepicker } from '../../index';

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

export const Info = (props: any) => {
	const data = [
		{ brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
		{ brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
		{ brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
		{ brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
		{ brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
	];

	return (
		// <StyletronProvider value={engine}>
		<DataTable value={data} onRowClick={(e: any) => console.log(e)}>
			<Column field="vin" header="Vin" />
			<Column field="year" header="Year" />
			<Column field="brand" header="Brand" />
			<Column field="color" header="Color" />
		</DataTable>
		// </StyletronProvider>
	);
};

const dataCars = [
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

export const Base = (props: any) => {
	return (
		<DataTable value={dataCars}>
			<Column field="vin" header="Vin" />
			<Column field="year" header="Year" />
			<Column field="brand" header="Brand" />
			<Column field="color" header="Color" />
		</DataTable>
	);
};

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

export const Sort = () => {
	return (
		<DataTable value={dataCars}>
			<Column field="vin" header="Vin" sortable={true} />
			<Column field="year" header="Year" sortable={true} />
			<Column field="brand" header="Brand" sortable={true} />
			<Column field="color" header="Color" />
		</DataTable>
	);
};

export const Scroll = () => {
	const data = [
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
	];

	const header = (
		<div className="p-datatable-title p-datatable-divider">
			<h3>Horizontal and Vertical</h3>
		</div>
	);

	return (
		<DataTable header={header} value={data} scrollable={true} scrollHeight="200px" style={{ width: '600px' }}>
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
				value={_data}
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

export const Resize = () => {
	return (
		<div style={{ width: '500px' }}>
			<DataTable value={dataCars} resizableColumns={true} columnResizeMode="fit">
				<Column field="vin" header="Vin" style={{ width: '20%' }} />
				<Column field="year" header="Year" style={{ width: '40%' }} />
				<Column field="brand" header="Brand" style={{ width: '20%' }} />
				<Column field="color" header="Color" style={{ width: '20%' }} />
			</DataTable>
		</div>
	);
};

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
			<DataTable value={cars} header={header} footer={footer} greyHeader>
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

export const Selection = () => {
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

export const SelectionCheckbox = () => {
	const [selectedCars3, setSelectedCars3] = useState(null);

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
				footer={displaySelection(selectedCars3)}
				selection={selectedCars3}
				onSelectionChange={(e: any) => setSelectedCars3(e.value)}
			>
				<Column selectionMode="multiple" style={{ width: '3em' }} />
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};

export const SelectionRadio = () => {
	const [selectedCar2, setSelectedCar2] = useState(null);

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
				footer={displaySelection(selectedCar2)}
				selection={selectedCar2}
				onSelectionChange={(e: any) => setSelectedCar2(e.value)}
			>
				<Column selectionMode="single" style={{ width: '3em' }} />
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};

export const SelectionMultiple = () => {
	const [selectedCars2, setSelectedCars2] = useState(null);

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
				selectionMode="multiple"
				header="Multiple Selection without MetaKey"
				footer={displaySelection(selectedCars2)}
				selection={selectedCars2}
				onSelectionChange={(e: any) => setSelectedCars2(e.value)}
				style={{ marginTop: '2em' }}
				metaKeySelection={false}
			>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};

const sales = [
	{
		brand: 'Apple',
		lastYearSale: '51%',
		thisYearSale: '40%',
		lastYearProfit: '$54,406.00',
		thisYearProfit: '$43,342',
	},
	{
		brand: 'Samsung',
		lastYearSale: '83%',
		thisYearSale: '96%',
		lastYearProfit: '$423,132',
		thisYearProfit: '$312,122',
	},
	{
		brand: 'Microsoft',
		lastYearSale: '38%',
		thisYearSale: '5%',
		lastYearProfit: '$12,321',
		thisYearProfit: '$8,500',
	},
	{
		brand: 'Philips',
		lastYearSale: '49%',
		thisYearSale: '22%',
		lastYearProfit: '$745,232',
		thisYearProfit: '$650,323,',
	},
	{ brand: 'Song', lastYearSale: '17%', thisYearSale: '79%', lastYearProfit: '$643,242', thisYearProfit: '500,332' },
	{ brand: 'LG', lastYearSale: '52%', thisYearSale: ' 65%', lastYearProfit: '$421,132', thisYearProfit: '$150,005' },
	{
		brand: 'Sharp',
		lastYearSale: '82%',
		thisYearSale: '12%',
		lastYearProfit: '$131,211',
		thisYearProfit: '$100,214',
	},
	{
		brand: 'Panasonic',
		lastYearSale: '44%',
		thisYearSale: '45%',
		lastYearProfit: '$66,442',
		thisYearProfit: '$53,322',
	},
	{ brand: 'HTC', lastYearSale: '90%', thisYearSale: '56%', lastYearProfit: '$765,442', thisYearProfit: '$296,232' },
	{
		brand: 'Toshiba',
		lastYearSale: '75%',
		thisYearSale: '54%',
		lastYearProfit: '$21,212',
		thisYearProfit: '$12,533',
	},
];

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

export const ReponsiveColumnsWidthWithBoundaries = () => {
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
						background: data.color,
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
						background: data.color,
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

	const onRowGroupExpand = (_event: any) => {};

	const onRowGroupCollapse = (_event: any) => {};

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
						background: data.color,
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

export const Paginator = (args: IPropTypes) => {
	const [items, setItems] = useState([]);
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
};

const statuses = [
	{ label: 'Unqualified', id: 'Unqualified' },
	{ label: 'Qualified', id: 'Qualified' },
	{ label: 'New', id: 'New' },
	{ label: 'Negotiation', id: 'Negotiation' },
	{ label: 'Renewal', id: 'Renewal' },
	{ label: 'Proposal', id: 'Proposal' },
];

const leads = [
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

export const Default = (props: any) => {
	const items = leads;
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedStatus, setSelectedStatus] = useState<any>(null);
	const [selectedDate, setSelectedDate] = useState([]);

	const dt = useRef<any>(null);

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
		const date = formatDate(event.date);
		setSelectedDate(date);
		dt.current.filter(date, 'date', 'custom');
	};
	const dateFilter = <Datepicker value={selectedDate} onDayClick={dateClick => onDateChange(dateClick)} />;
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

export const Filterss = (props: any) => {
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
					borderTop: '1px solid var(--epods--border-color)',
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

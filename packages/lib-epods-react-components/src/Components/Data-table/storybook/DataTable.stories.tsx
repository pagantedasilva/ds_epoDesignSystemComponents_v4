import React, { useRef, useEffect, useState } from 'react';
import { DocDataTable as _DataTable, IPropTypes } from './DataTableDoc';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { data } from '../exampleData';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from 'primereact/multiselect';
import { DataTable } from '..';

export default {
	title: 'Information/DataTable',
	component: DataTable,
	argTypes: {},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Base = (args: IPropTypes) => {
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
			onRowReorder={onRowReorder}
			onColReorder={onColReorder}
			paginator
			rows={1}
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

	const onBrandChange = (event: any) => {
		dt.current.filter(event.value, 'brand', 'equals');
		setSelectedBrand(event.value);
	};
	const onColorChange = (event: any) => {
		dt.current.filter(event.value, 'color', 'in');
		setSelectedColors(event.value);
	};
	const header = (
		<div style={{ textAlign: 'left' }}>
			<i className="pi pi-search" style={{ margin: '0.4rem 0.4rem 0 0' }}></i>
			<InputText
				type="search"
				onInput={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
				placeholder="Global Search"
				size={50}
			/>
		</div>
	);
	const brandFilter = (
		<Dropdown
			style={{ width: '100%' }}
			placeholder="Select a Brand"
			value={selectedBrand}
			options={brands}
			onChange={onBrandChange}
			showClear
		/>
	);
	const colorFilter = (
		<MultiSelect
			style={{ width: '100%' }}
			placeholder="Select Colors"
			value={selectedColors}
			options={colors}
			onChange={onColorChange}
		/>
	);
	return (
		<div>
			<DataTable
				ref={dt}
				value={cars}
				paginator
				rows={10}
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
			<DataTable value={cars} paginator rows={10} emptyMessage="No records found" autoLayout>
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

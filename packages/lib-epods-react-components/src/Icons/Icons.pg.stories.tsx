import React, { useRef, useEffect, useState } from 'react';
import { Column } from '../Components/Column';
import { Input } from '../Components/Input';
import { DataTable } from '../Components/Data-table';

import { Primary } from '@storybook/addon-docs/blocks';
import { Verified } from './Verified'
import { data } from './Data';
export default {
	title: 'Iconography/Icons',
	component: Verified,
	argTypes: {
		fontSize: { table: { category: 'Theming and layout' }, options: ['x-small', 'small', 'medium', 'large', 'x-large'], control: { type: 'select' } },
		htmlColor: { table: { category: 'Theming and layout' }, control: { type: 'text' } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<Primary />
				</div>
			),
		},
	},
};

export const Icon = (args: any) => {

	return (
		<p className="text-primary">
			<Verified {...args} />
		</p>
	);
};


export const BaseWithToolbarPaginator = () => {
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
				<h3>Iconography</h3>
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
		return <b>{value.data.text}</b>;
	};

	const tagBodyTemplate = value => {
		return value.data.tag;
	};

	const descriptionBodyTemplate = value => {
		return <b>{value.data.description}</b>;
	};

	const placeholder = 'Placeholder';

	return (
		<DataTable
			size="compact"
			ref={dt}
			value={items}
			header={header}
			globalFilter={globalFilter}
			rowsPerPage={25}
			emptyMessage="No records found."
			onSelectionChange={(e: any) => setSelectedRows(e.value)}
			reorderableColumns
			paginator
			onRowReorder={onRowReorder}
			onColReorder={onColReorder}
			paginatorTemplate="Toolbar"
		>
			<Column
				field="text"
				header="Component name"
				body={textBodyTemplate}
				sortable
				filterMatchMode="contains"
				filterField="data.text"
				sortField="data.text"
			/>
			<Column
				field="tag"
				header="Icon"
				body={tagBodyTemplate}
				sortable
				filterMatchMode="contains"
				filterField="data.tag"
				sortField="data.tag"
			/>
			<Column
				field="description"
				header="Import"
				body={descriptionBodyTemplate}
				sortable
				filterMatchMode="contains"
				filterField="data.description"
				sortField="data.description"
			/>
		</DataTable>
	);
};


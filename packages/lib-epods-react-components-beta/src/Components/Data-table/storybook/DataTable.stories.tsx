import React, { useRef, useEffect, useState } from 'react';
import { DocDataTable as DataTable, IPropTypes } from './DataTableDoc';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { data } from '../../Data-tree/exampleData';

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
		return (
			<>
				<span className="p-column-title">Link</span>
				<Link>{value.data.link}</Link>
			</>
		);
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
			forwardedRef={dt}
			value={items}
			header={header}
			globalFilter={globalFilter}
			emptyMessage="No records found."
			onSelectionChange={(e: any) => setSelectedRows(e.value)}
			reorderableColumns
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
			/>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
			/>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
			/>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
			/>
			<Column
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
			/>
			<Column
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
				filterMatchMode="contains"
			/>
		</DataTable>
	);
};

import React, { useRef, useEffect, useState } from 'react';
import { DocDataTable as DataTable, IPropTypes } from './DataTableDoc';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';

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

const DataTableExample = (args: any) => {
	const [items, setItems] = useState([]);
	const [selectedRows, setSelectedRows] = useState(null);
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = useRef<any>(null);

	useEffect(() => {
		setItems(args.value);
	}, [args.value]);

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

	const placeholder = 'Placeholder';

	return (
		<DataTable
			forwardedRef={dt}
			value={items}
			header={header}
			globalFilter={globalFilter}
			emptyMessage="No records found"
			className="p-datatable-responsive-demo"
			onSelectionChange={(e: any) => setSelectedRows(e.value)}
			reorderableColumns
			onRowReorder={onRowReorder}
			onColReorder={onColReorder}
		>
			<Column rowReorder style={{ width: '0em' }} />
			<Column field="text" header="Subtitle" filter filterPlaceholder={placeholder} sortable />
			<Column field="tag" header="Subtitle" filter filterPlaceholder={placeholder} sortable />
			<Column field="description" header="Subtitle" filter filterPlaceholder={placeholder} sortable />
			<Column field="link" header="Subtitle" filter filterPlaceholder={placeholder} sortable />
			<Column field="badge" header="Subtitle" filter filterPlaceholder={placeholder} sortable />
			<Column field="button" header="Subtitle" filter filterPlaceholder={placeholder} sortable />
		</DataTable>
	);
};

const data = [
	{
		title: (
			<div>
				<p>Text</p>
			</div>
		),
		text: <p>Text</p>,
		tag: <Tag closeable={false}>Tag</Tag>,
		description: <p>Lorem ipsum dolor sit a</p>,
		link: <Link>Link</Link>,
		badge: <Badge theme="grey">1</Badge>,
		button: <Button theme="tertiary">Button</Button>,
	},
	{
		title: (
			<div>
				<p>Cloud</p>
			</div>
		),
		text: <p>Cloud text</p>,
		tag: <Tag closeable={false}>Tag</Tag>,
		description: <p>Lorem ipsum dolor sit a</p>,
		link: <Link>Link</Link>,
		badge: <Badge theme="grey">1</Badge>,
		button: <Button theme="tertiary">Button</Button>,
	},
	{
		title: (
			<div>
				<p>Desktop</p>
			</div>
		),
		text: <p>Desktop text</p>,
		tag: <Tag closeable={false}>Tag</Tag>,
		description: <p>Lorem ipsum dolor sit a</p>,
		link: <Link>Link</Link>,
		badge: <Badge theme="grey">1</Badge>,
		button: <Button theme="tertiary">Button</Button>,
	},
	{
		title: (
			<div>
				<p>Downloads</p>
			</div>
		),
		text: <p>Downloads text</p>,
		tag: <Tag closeable={false}>Tag</Tag>,
		description: <p>Lorem ipsum dolor sit a</p>,
		link: <Link>Link</Link>,
		badge: <Badge theme="grey">1</Badge>,
		button: <Button theme="tertiary">Button</Button>,
	},
];

export const Base = () => {
	return <DataTableExample value={data} />;
};

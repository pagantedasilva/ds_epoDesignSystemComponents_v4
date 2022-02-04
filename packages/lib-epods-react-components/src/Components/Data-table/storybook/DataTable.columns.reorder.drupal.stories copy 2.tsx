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
	title: 'Information/DataTable/ColumnsReorder',
	component: DataTable,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const Example = () => {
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
};`
			},
		},
	},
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
					header={header}
					globalFilter={globalFilter}
					emptyMessage="No records found"
					className="p-datatable-responsive-demo"
					onSelectionChange={(e: any) => setSelectedRows(e.value)}
					reorderableColumns
					onColReorder={onColReorder}
				>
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
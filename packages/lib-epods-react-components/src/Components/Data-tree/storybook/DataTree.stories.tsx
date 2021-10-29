import React, { useState } from 'react';

import { DocDataTree as DataTree, IPropTypes } from './DataTreeDoc';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Tag } from '../../Tag';
import { Badge } from '../../Badge';
import { data } from '../exampleData';

export default {
	title: 'Information/DataTree',
	component: DataTree,
};

export const Base = () => {
	const [globalFilter1, setGlobalFilter1] = useState(null);
	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);

	const treeTableFuncMap = {
		globalFilter1: setGlobalFilter1,
	};

	const getHeader = globalFilterKey => {
		return (
			<>
				<div className="p-treetable-title p-treetable-divider">
					<h3>Table title</h3>
					<div className="p-treetable-search">
						<Input
							type="search"
							onChange={e => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
							placeholder="Global Search"
							aria-label="Real label"
							iconBefore="search"
						/>
					</div>
				</div>
				<div className="p-treetable-buttons p-treetable-divider flex">
					<h5 className="mr-m">3 Selected</h5>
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
	};

	let header1 = getHeader('globalFilter1');
	const placeholder = 'Placeholder';

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const tagBodyTemplate = value => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};

	const linkBodyTemplate = value => {
		return <Link>{value.data.link}</Link>;
	};
	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	return (
		<DataTree
			value={data}
			data-epo="epo-data-tree"
			selectionKeys={selectedNodeKeys1}
			globalFilter={globalFilter1}
			header={header1}
			selectionMode="checkbox"
			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
		>
			<Column
				field="title"
				header="title"
				expander
				filterPlaceholder={placeholder}
				filter
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="text"
				header="Subtitle"
				body={textBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
		</DataTree>
	);
};

export const BaseWithPaginator = () => {
	const [globalFilter1, setGlobalFilter1] = useState(null);
	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);

	const treeTableFuncMap = {
		globalFilter1: setGlobalFilter1,
	};

	const getHeader = globalFilterKey => {
		// console.log('selection', setSelectedNodeKeys1);

		return (
			<>
				<div className="p-treetable-title p-treetable-divider">
					<h3>Table title</h3>
					<div className="p-treetable-search">
						<Input
							type="search"
							onChange={e => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
							placeholder="Global Search"
							aria-label="Real label"
							iconBefore="search"
						/>
					</div>
				</div>
				<div className="p-treetable-buttons p-treetable-divider flex">
					<h5 className="mr-m">3 Selected</h5>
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
	};

	let header1 = getHeader('globalFilter1');
	const placeholder = 'Placeholder';

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const tagBodyTemplate = value => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};

	const linkBodyTemplate = value => {
		return <Link>{value.data.link}</Link>;
	};
	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	return (
		<DataTree
			value={data}
			data-epo="epo-data-tree"
			selectionKeys={selectedNodeKeys1}
			globalFilter={globalFilter1}
			header={header1}
			selectionMode="checkbox"
			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
			paginator
		>
			<Column
				field="title"
				header="title"
				expander
				filterPlaceholder={placeholder}
				filter
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="text"
				header="Subtitle"
				body={textBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
		</DataTree>
	);
};

export const BaseWithToolbarPaginator = () => {
	const [globalFilter1, setGlobalFilter1] = useState(null);
	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);

	const treeTableFuncMap = {
		globalFilter1: setGlobalFilter1,
	};

	const getHeader = globalFilterKey => {
		// console.log('selection', setSelectedNodeKeys1);

		return (
			<>
				<div className="p-treetable-title p-treetable-divider">
					<h3>Table title</h3>
					<div className="p-treetable-search">
						<Input
							type="search"
							onChange={e => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
							placeholder="Global Search"
							aria-label="Real label"
							iconBefore="search"
						/>
					</div>
				</div>
				<div className="p-treetable-buttons p-treetable-divider flex">
					<h5 className="mr-m">3 Selected</h5>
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
	};

	let header1 = getHeader('globalFilter1');
	const placeholder = 'Placeholder';

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const tagBodyTemplate = value => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};

	const linkBodyTemplate = value => {
		return <Link>{value.data.link}</Link>;
	};
	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	return (
		<DataTree
			value={data}
			data-epo="epo-data-tree"
			selectionKeys={selectedNodeKeys1}
			globalFilter={globalFilter1}
			header={header1}
			selectionMode="checkbox"
			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
			paginatorTemplate="Toolbar"
			paginator
			rowsPerPage={3}
		>
			<Column
				field="title"
				header="title"
				expander
				filterPlaceholder={placeholder}
				filter
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="text"
				header="Subtitle"
				body={textBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				filterMatchMode="contains"
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
		</DataTree>
	);
};

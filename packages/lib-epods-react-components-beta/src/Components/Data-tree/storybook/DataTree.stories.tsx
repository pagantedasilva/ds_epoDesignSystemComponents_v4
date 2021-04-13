import React, { useState, useEffect, useRef } from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';

import { DocDataTree as DataTree, IPropTypes } from './DataTreeDoc';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { exampleData, data } from '../exampleData';
import { Link } from '../../Link';
import { Tag } from '../../Tag';

export default {
	title: 'Information/DataTree',
	component: DataTree,
};

export const Base = (args: IPropTypes) => {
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

	const sizeFilter = (value, filter) => {
		return (filter = value.title);
	};

	const mysort = event => {
		// return (event.field = event.title);
		event.order = event.title;
	};

	console.log('filter', sizeFilter);
	return (
		<DataTree
			value={exampleData}
			data-epo="epo-table"
			selectionKeys={selectedNodeKeys1}
			globalFilter={globalFilter1}
			header={header1}
			selectionMode="checkbox"
			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
			sortField="tag"
			{...args}
		>
			<Column
				field="title"
				header="Subtitle"
				expander
				filterPlaceholder={placeholder}
				sortable
				filter
				filterMatchMode="custom"
				filterFunction={sizeFilter}
			></Column>
			<Column
				filterMatchMode="contains"
				field="text"
				header="Subtitle"
				filter
				filterPlaceholder={placeholder}
				sortField="custom"
				sortFunction={mysort}
			></Column>
			<Column
				filterMatchMode="contains"
				field="tag"
				header="Subtitle"
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="description"
				header="Subtitle"
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="link"
				header="Subtitle"
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="badge"
				header="Subtitle"
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
			<Column
				filterMatchMode="contains"
				field="button"
				header="Subtitle"
				filter
				filterPlaceholder={placeholder}
				sortable
			></Column>
		</DataTree>
	);
};

import React, { useState, useEffect, useRef } from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';

import { DocDataTree as DataTree, IPropTypes } from './DataTreeDoc';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { exampleData } from '../exampleData';
import { Link } from '../../Link';

export default {
	title: 'Information/DataTree',
	component: DataTree,
};

const DataTableExample = (args: IPropTypes) => {
	//const [items, setItems] = useState([]);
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

	return (
		<DataTree
			data-epo="epo-table"
			selectionKeys={selectedNodeKeys1}
			globalFilter={globalFilter1}
			header={header1}
			selectionMode="checkbox"
			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
			{...args}
		>
			<Column field="title" header="Subtitle" expander filter filterPlaceholder={placeholder} sortable></Column>
			<Column field="text" header="Subtitle" filter filterPlaceholder={placeholder} sortable></Column>
			<Column field="tag" header="Subtitle" filter filterPlaceholder={placeholder} sortable></Column>
			<Column field="description" header="Subtitle" filter filterPlaceholder={placeholder} sortable></Column>
			<Column field="link" header="Subtitle" filter filterPlaceholder={placeholder} sortable></Column>
			<Column field="badge" header="Subtitle" filter filterPlaceholder={placeholder} sortable></Column>
			<Column field="button" header="Subtitle" filter filterPlaceholder={placeholder} sortable></Column>
		</DataTree>
	);
};

export const Base = () => {
	return <DataTableExample value={exampleData} />;
};

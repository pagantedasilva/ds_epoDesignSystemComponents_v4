import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown } from '../../Dropdown';
import { Input } from '../../Input';
import { Column } from '../../Datatable';
import { DataTree } from '../';
import { engine } from './0-datatree-info.stories';

export default {
	title: 'DataTree',
	component: DataTree,
};

const DataTableFilterDemo = () => {
	const [nodes, setNodes] = useState<any>([]);
	const [first, setFirst] = useState<any>(0);
	const [rows, setRows] = useState<any>(10);
	const [totalRecords, setTotalRecords] = useState<any>(0);
	const [loading, setLoading] = useState<any>(true);

	const loadNodes = (first: any, rows: any) => {
		const nodes = [];

		for (let i = 0; i < rows; i++) {
			const node = {
				key: first + i,
				data: {
					name: 'Item ' + (first + i),
					size: Math.floor(Math.random() * 1000) + 1 + 'kb',
					type: 'Type ' + (first + i),
				},
				leaf: false,
			};

			nodes.push(node);
		}

		return nodes;
	};
	useEffect(() => {
		setLoading(false);
		setNodes(loadNodes(first, rows));
		setTotalRecords(10000);
	}, []);

	const onExpand = (event: any) => {
		if (!event.node.children) {
			setLoading(true);

			setTimeout(() => {
				setLoading(false);
				const lazyNode = { ...event.node };

				lazyNode.children = [
					{
						data: {
							name: lazyNode.data.name + ' - 0',
							size: Math.floor(Math.random() * 1000) + 1 + 'kb',
							type: 'File',
						},
					},
					{
						data: {
							name: lazyNode.data.name + ' - 1',
							size: Math.floor(Math.random() * 1000) + 1 + 'kb',
							type: 'File',
						},
					},
				];

				const nodesData = nodes.map((node: any) => {
					if (node.key === event.node.key) {
						node = lazyNode;
					}

					return node;
				});
				setLoading(false);
				setNodes(nodesData);
			}, 250);
		}
	};

	const onPage = (event: any) => {
		setLoading(false);

		//imitate delay of a backend call
		setTimeout(() => {
			setFirst(event.first);
			setRows(event.rows);
			setNodes(loadNodes(event.first, event.rows));
			setLoading(false);
		}, 500);
	};
	return (
		<DataTree
			value={nodes}
			lazy
			paginator
			totalRecords={totalRecords}
			first={first}
			rows={rows}
			onPage={onPage}
			onExpand={onExpand}
			loading={loading}
		>
			<Column field="name" header="Name" expander></Column>
			<Column field="size" header="Size"></Column>
			<Column field="type" header="Type"></Column>
		</DataTree>
	);
};

storiesOf('Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree lazy', () => (
		<StyletronProvider value={engine}>
			<DataTableFilterDemo></DataTableFilterDemo>
		</StyletronProvider>
	));

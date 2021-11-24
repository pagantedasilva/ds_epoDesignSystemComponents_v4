import React, { useEffect, useRef, useState } from 'react';

import { DataTree, Row } from '..';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Tag } from '../../Tag';
import { Badge } from '../../Badge';
import { data, brands, folderStructureData, carBrands, carColors, cars } from '../exampleData';
import { Dropdown } from '../..';
import TreeNode from 'primereact/components/treenode/TreeNode';

export default {
	title: 'Information/DataTree',
	component: DataTree,
};

export const Info = () => {
	const data1 = [
		{
			key: '0',
			data: { name: 'Applications', size: '100kb', type: 'Folder' },
			children: [
				{
					key: '0-0',
					data: { name: 'React', size: '25kb', type: 'Folder' },
					children: [
						{ key: '0-0-0', data: { name: 'react.app', size: '10kb', type: 'Application' } },
						{ key: '0-0-1', data: { name: 'native.app', size: '10kb', type: 'Application' } },
						{ key: '0-0-2', data: { name: 'mobile.app', size: '5kb', type: 'Application' } },
					],
				},
				{ key: '0-1', data: { name: 'editor.app', size: '25kb', type: 'Application' } },
				{ key: '0-2', data: { name: 'settings.app', size: '50kb', type: 'Application' } },
			],
		},
		{
			key: '1',
			data: { name: 'Cloud', size: '20kb', type: 'Folder' },
			children: [
				{ key: '1-0', data: { name: 'backup-1.zip', size: '10kb', type: 'Zip' } },
				{ key: '1-1', data: { name: 'backup-2.zip', size: '10kb', type: 'Zip' } },
			],
		},
	] as TreeNode[];

	return (
		<DataTree value={data1}>
			<Column field="name" header="Name" expander></Column>
			<Column field="size" header="Size"></Column>
			<Column field="type" header="Type"></Column>
		</DataTree>
	);
};

export const Base = () => {
	return (
		<DataTree value={folderStructureData}>
			<Column field="name" header="Name" expander></Column>
			<Column field="size" header="Size"></Column>
			<Column field="type" header="Type"></Column>
		</DataTree>
	);
};

export const ReorderableColumns = () => {
	return (
		<DataTree value={folderStructureData} reorderableColumns>
			<Column field="name" header="Name" expander></Column>
			<Column field="size" header="Size"></Column>
			<Column field="type" header="Type"></Column>
		</DataTree>
	);
};

export const ContextMenuu = (props: any) => {
	const [expandedKeys, setExpandedKeys] = useState<any>({});
	const [selectedNodeKey, setSelectedNodeKey] = useState<any>(null);
	const toast = useRef<any>(null);
	const cm = useRef<any>(null);

	// const menu = [
	// 	{
	// 		label: 'View Key',
	// 		icon: 'edit',
	// 		command: () => {
	// 			toast.current.show({ severity: 'success', summary: 'Node Key', detail: selectedNodeKey });
	// 		},
	// 	},
	// 	{
	// 		label: 'Toggle',
	// 		icon: 'menu',
	// 		command: () => {
	// 			const _expandedKeys = { ...expandedKeys };
	// 			if (_expandedKeys[selectedNodeKey]) delete _expandedKeys[selectedNodeKey];
	// 			else _expandedKeys[selectedNodeKey] = true;
	// 			setExpandedKeys(_expandedKeys);
	// 		},
	// 	},
	// ];

	return (
		<div>
			{/* <ContextMenu model={menu} ref={cm} onHide={() => setSelectedNodeKey(null)} /> */}

			{/* <DataTree
				value={folderStructureData}
				expandedKeys={expandedKeys}
				onToggle={(e: any) => setExpandedKeys(e.value)}
				// contextMenuSelectionKey={selectedNodeKey}
				onContextMenuSelectionChange={(event: any) => setSelectedNodeKey(event.value)}
				onContextMenu={(event: any) => cm.current.show(event.originalEvent)}
			>
				<Column field="name" header="Name" expander></Column>
				<Column field="size" header="Size"></Column>
				<Column field="type" header="Type"></Column>
			</DataTree> */}
			{/* <ContextMenu model={menu} ref={cm} onHide={() => setSelectedNodeKey(null)} /> */}

			<DataTree
				value={folderStructureData}
				expandedKeys={expandedKeys}
				onToggle={e => setExpandedKeys(e.value)}
				contextMenuSelectionKey={selectedNodeKey}
				onContextMenuSelectionChange={event => setSelectedNodeKey(e.value)}
				onContextMenu={event => cm.current.show(event.originalEvent)}
			>
				<Column field="name" header="Name" expander></Column>
				<Column field="size" header="Size"></Column>
				<Column field="type" header="Type"></Column>
			</DataTree>
		</div>
	);
};

export const Responsive = (props: any) => {
	const nameTemplate = (node: any) => {
		return (
			<>
				<span>{node.data.name}</span>
				<span className="sm-visible"> {node.data.size}</span>
				<span className="sm-visible"> {node.data.type}</span>
			</>
		);
	};

	const header = (
		<div className="p-treetable-title p-treetable-divider">
			<h3>Responsive TreeTable</h3>
		</div>
	);
	return (
		<div className="treetable-responsive-demo">
			<DataTree value={folderStructureData} header={header}>
				<Column field="name" header="Name" body={nameTemplate} expander></Column>
				<Column field="size" header="Size" headerClassName="sm-invisible" bodyClassName="sm-invisible"></Column>
				<Column field="type" header="Type" headerClassName="sm-invisible" bodyClassName="sm-invisible"></Column>
			</DataTree>
		</div>
	);
};

export const Templating = (props: any) => {
	const actionTemplate = () => {
		return (
			<div>
				<Button iconBefore="edit"></Button>
			</div>
		);
	};
	const header = (
		<div className="p-treetable-title p-treetable-divider">
			<h3>Responsive TreeTable</h3>
		</div>
	);

	const footer = (
		<div style={{ textAlign: 'left' }}>
			<Button iconBefore="menu" />
		</div>
	);
	return (
		<DataTree value={folderStructureData} header={header} footer={footer}>
			<Column field="name" header="Name" expander></Column>
			<Column field="size" header="Size"></Column>
			<Column field="type" header="Type"></Column>
			<Column body={actionTemplate} style={{ textAlign: 'center', width: '8em' }} />
		</DataTree>
	);
};

export const Paginator = () => {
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

export const ToolbarPaginator = () => {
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

export const Sort = () => {
	return (
		<>
			<h3>Single sort</h3>
			<DataTree value={folderStructureData} defaultSortOrder={-1}>
				<Column field="name" header="Name" expander sortable></Column>
				<Column field="size" header="Size" sortable></Column>
				<Column field="type" header="Type" sortable></Column>
			</DataTree>
			<br />
			<h3>Multiple sort</h3>
			<DataTree value={folderStructureData} sortMode="multiple" defaultSortOrder={-1}>
				<Column field="name" header="Name" expander sortable></Column>
				<Column field="size" header="Size" sortable></Column>
				<Column field="type" header="Type" sortable></Column>
			</DataTree>
		</>
	);
};

export const Filter = (props: any) => {
	const [globalFilter, setGlobalFilter] = useState<any>(null);
	const [selectedBrand, setSelectedBrand] = useState<any>([]);
	const [selectedColors, setSelectedColors] = useState<any>([]);

	const dt = useRef<any>(null);

	const onBrandChange = (event: any) => {
		if (event.value.length == 0) {
			// dt.current.filter([], 'brand', 'equals');
		} else {
			// dt.current.filter(event.value[0].id, 'brand', 'equals');
			setSelectedBrand([event.value[0]]);
		}
	};

	const onColorChange = (event: any) => {
		console.log(event);
		if (event.value.length == 0) {
			console.log('if', dt);
			// dt.current.filter([], 'color', 'equals');
		} else {
			console.log('else', dt);
			// dt.current.filter(event.value[0].id, 'color', 'equals');
			setSelectedColors([event.value[0]]);
		}
	};

	const header = (
		<div style={{ textAlign: 'left' }}>
			<i className="pi pi-search" style={{ margin: '4px 4px 0 0' }}></i>
			<Input placeholder="Global Search" type="search" onChange={(e: any) => setGlobalFilter(e.target.value)} />
		</div>
	);

	const brandFilter = (
		<Dropdown
			placeholder="Select a Brand"
			value={selectedBrand}
			options={carBrands}
			onChange={onBrandChange}
			clearable
		/>
	);
	const colorFilter = (
		<Dropdown placeholder="Select Colors" value={selectedColors} options={carColors} onChange={onColorChange} />
	);

	return (
		<DataTree
			forwardedRef={dt}
			value={cars}
			header={header}
			globalFilter={globalFilter}
			emptyMessage="No records found"
		>
			<Column field="vin" header="Vin" filter filterPlaceholder="Vin starts with" expander />
			<Column field="year" header="Year" filter filterPlaceholder="Year contains" filterMatchMode="contains" />
			<Column field="brand" header="Brand" filter filterElement={brandFilter} />
			<Column field="color" header="Color" filter filterElement={colorFilter} />
		</DataTree>
	);
};

export const Selection = (props: any) => {
	const [selectedNodeKey1, setSelectedNodeKey1] = useState<any>(null);
	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);
	const [selectedNodeKeys2, setSelectedNodeKeys2] = useState<any>(null);

	return (
		<div>
			<h3>SINGLE</h3>
			<DataTree
				value={cars}
				selectionMode="single"
				selectionKeys={selectedNodeKey1}
				onSelectionChange={(e: any) => setSelectedNodeKey1(e.value)}
			>
				<Column field="vin" header="Vin" expander />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTree>
			<br />
			<h3>Multiple</h3>
			<DataTree
				value={cars}
				selectionMode="multiple"
				selectionKeys={selectedNodeKeys1}
				onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
				metaKeySelection={false}
			>
				<Column field="vin" header="Vin" expander />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTree>
			<br />
			<h3>Checkbox</h3>
			<DataTree
				value={cars}
				selectionMode="checkbox"
				selectionKeys={selectedNodeKeys2}
				onSelectionChange={(e: any) => setSelectedNodeKeys2(e.value)}
			>
				<Column field="vin" header="Vin" expander />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTree>
		</div>
	);
};

export const ColumnGroup = (props: any) => {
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
		<DataTree value={brands} headerColumnGroup={headerGroup} footerColumnGroup={footerGroup}>
			<Column field="brand" expander />
			<Column field="lastYearSale" />
			<Column field="thisYearSale" />
			<Column field="lastYearProfit" />
			<Column field="thisYearProfit" />
		</DataTree>
	);
};

export const Lazy = () => {
	const [nodes, setNodes] = useState<any>([]);
	const [first, setFirst] = useState<any>(0);
	const [rows, setRows] = useState<any>(10);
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
	}, [first, rows]);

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
		setLoading(true);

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
			// totalRecords={totalRecords}
			// first={first}
			// rows={rows}
			onPage={onPage}
			onExpand={onExpand}
			loading={loading}
			paginatorTemplate="Toolbar"
			paginator
			rowsPerPage={3}
		>
			<Column field="name" header="Name" expander></Column>
			<Column field="size" header="Size"></Column>
			<Column field="type" header="Type"></Column>
		</DataTree>
	);
};

const EditDemo = (props: any) => {
	const [data, setData] = useState([]);

	useEffect(() => {
		setData(props.value);
	}, [props.value]);

	const findNodeByKey = (nodes: any, key: string) => {
		const path = key.split('-');
		let node;
		while (path.length) {
			const list: any = node ? node.children : nodes;
			node = list[parseInt(path[0], 10)];
			path.shift();
		}
		return node;
	};

	const onEditorValueChange = (props: any, value: string) => {
		const newNodes = JSON.parse(JSON.stringify(data));
		const editedNode = findNodeByKey(newNodes, props.node.key);
		editedNode.data[props.field] = value;
		setData(newNodes);
	};
	const inputTextEditor = (props: any, field: string) => {
		return (
			<Input
				type="text"
				value={props.node.data[field]}
				onChange={(e: any) => onEditorValueChange(props, (e.target as HTMLInputElement).value)}
			/>
		);
	};
	const sizeEditor = (props: any) => {
		return inputTextEditor(props, 'size');
	};
	const typeEditor = (props: any) => {
		return inputTextEditor(props, 'type');
	};
	// const requiredValidator = (props: any) => {
	// 	const value = props.node.data[props.field];
	// 	return value && value.length > 0;
	// };
	return (
		<DataTree value={data}>
			<Column field="name" header="Name" expander style={{ height: '3.5em' }}></Column>
			<Column
				field="size"
				header="Size"
				editor={sizeEditor}
				// editorValidator={requiredValidator}
				style={{ height: '3.5em' }}
			></Column>
			<Column field="type" header="Type" editor={typeEditor} style={{ height: '3.5em' }}></Column>
		</DataTree>
	);
};

export const Edit = () => {
	return <EditDemo value={folderStructureData} />;
};

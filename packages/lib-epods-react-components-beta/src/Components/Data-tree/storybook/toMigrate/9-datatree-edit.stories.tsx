import React, { useState, useEffect } from 'react';
import { DataTree } from '../../';
import { Column } from '../../../Column';
import { Input } from '../../../Input';
import { storiesOf } from '@storybook/react';

import {exampleData} from './exampleData'

export default {
	title: 'toMigrate/DataTree',
	component: DataTree,
};

const DataTableEditDemo = (props: any) => {
	const [data, setData] = useState([]);

	useEffect(() => {
		setData(props.value);
	}, []);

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
	const requiredValidator = (props: any) => {
		const value = props.node.data[props.field];
		return value && value.length > 0;
	};
	return (
		<DataTree value={data}>
			<Column field="name" header="Name" expander style={{ height: '3.5em' }}></Column>
			<Column
				field="size"
				header="Size"
				editor={sizeEditor}
				editorValidator={requiredValidator}
				style={{ height: '3.5em' }}
			></Column>
			<Column field="type" header="Type" editor={typeEditor} style={{ height: '3.5em' }}></Column>
		</DataTree>
	);
};

storiesOf('ToMigrate/Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree edit', () => (
		<>
			<DataTableEditDemo value={exampleData} />
		</>
	));

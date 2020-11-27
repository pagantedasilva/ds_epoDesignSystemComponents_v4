import React, { useState, useEffect } from 'react';
import { Input } from '../../Input';
import { Column } from '../../Datatable';
import { DataTree } from '../';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-datatree-info.stories';

export default {
	title: 'DataTree',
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

const data = [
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
	{
		key: '2',
		data: { name: 'Desktop', size: '150kb', type: 'Folder' },
		children: [
			{ key: '2-0', data: { name: 'note-meeting.txt', size: '50kb', type: 'Text' } },
			{ key: '2-1', data: { name: 'note-todo.txt', size: '100kb', type: 'Text' } },
		],
	},
	{
		key: '3',
		data: { name: 'Documents', size: '75kb', type: 'Folder' },
		children: [
			{
				key: '3-0',
				data: { name: 'Work', size: '55kb', type: 'Folder' },
				children: [
					{ key: '3-0-0', data: { name: 'Expenses.doc', size: '30kb', type: 'Document' } },
					{ key: '3-0-1', data: { name: 'Resume.doc', size: '25kb', type: 'Resume' } },
				],
			},
			{
				key: '3-1',
				data: { name: 'Home', size: '20kb', type: 'Folder' },
				children: [{ key: '3-1-0', data: { name: 'Invoices', size: '20kb', type: 'Text' } }],
			},
		],
	},
	{
		key: '4',
		data: { name: 'Downloads', size: '25kb', type: 'Folder' },
		children: [
			{
				key: '4-0',
				data: { name: 'Spanish', size: '10kb', type: 'Folder' },
				children: [
					{ key: '4-0-0', data: { name: 'tutorial-a1.txt', size: '5kb', type: 'Text' } },
					{ key: '4-0-1', data: { name: 'tutorial-a2.txt', size: '5kb', type: 'Text' } },
				],
			},
			{
				key: '4-1',
				data: { name: 'Travel', size: '15kb', type: 'Text' },
				children: [
					{ key: '4-1-0', data: { name: 'Hotel.pdf', size: '10kb', type: 'PDF' } },
					{ key: '4-1-1', data: { name: 'Flight.pdf', size: '5kb', type: 'PDF' } },
				],
			},
		],
	},
	{
		key: '5',
		data: { name: 'Main', size: '50kb', type: 'Folder' },
		children: [
			{ key: '5-0', data: { name: 'bin', size: '50kb', type: 'Link' } },
			{ key: '5-1', data: { name: 'etc', size: '100kb', type: 'Link' } },
			{ key: '5-2', data: { name: 'var', size: '100kb', type: 'Link' } },
		],
	},
	{
		key: '6',
		data: { name: 'Other', size: '5kb', type: 'Folder' },
		children: [
			{ key: '6-0', data: { name: 'todo.txt', size: '3kb', type: 'Text' } },
			{ key: '6-1', data: { name: 'logo.png', size: '2kb', type: 'Picture' } },
		],
	},
	{
		key: '7',
		data: { name: 'Pictures', size: '150kb', type: 'Folder' },
		children: [
			{ key: '7-0', data: { name: 'barcelona.jpg', size: '90kb', type: 'Picture' } },
			{ key: '7-1', data: { name: 'primeng.png', size: '30kb', type: 'Picture' } },
			{ key: '7-2', data: { name: 'prime.jpg', size: '30kb', type: 'Picture' } },
		],
	},
	{
		key: '8',
		data: { name: 'Videos', size: '1500kb', type: 'Folder' },
		children: [
			{ key: '8-0', data: { name: 'primefaces.mkv', size: '1000kb', type: 'Video' } },
			{ key: '8-1', data: { name: 'intro.avi', size: '500kb', type: 'Video' } },
		],
	},
];

storiesOf('Information/DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree edit', () => (
		<StyletronProvider value={engine}>
			<DataTableEditDemo value={data} />
		</StyletronProvider>
	));

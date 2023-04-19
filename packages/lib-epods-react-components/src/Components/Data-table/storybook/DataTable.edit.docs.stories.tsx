import React, { useEffect, useRef, useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { editData } from '../exampleData';
import { Input } from '../../Input';
import { Dropdown } from '../../Dropdown';

export default {
	title: 'Information/DataTable/Edit',
	component: DataTable,
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const CollEditing = () => {
	const [products, setProducts] = useState<any>(null);

	const statuses = [
		{ label: 'In Stock', id: 'INSTOCK' },
		{ label: 'Low Stock', id: 'LOWSTOCK' },
		{ label: 'Out of Stock', id: 'OUTOFSTOCK' },
	];

	useEffect(() => {
		setProducts(editData);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const onEditorValueChange = (props, value) => {
		let updatedProducts = [...props.value];
		updatedProducts[props.rowIndex][props.field] = value;
		setProducts(updatedProducts);
	};

	const onEditorDropdownValueChange = (props, value) => {
		let updatedProducts = [...props.value];
		updatedProducts[props.rowIndex][props.field] = value;
		setProducts(updatedProducts);
	};

	const inputTextEditor = (props, field) => {
		return (
			<Input
				type="text"
				value={props.rowData[field]}
				onChange={e => onEditorValueChange(props, e.target.value)}
			/>
		);
	};
	const getStatusLabel = status => {
		return status?.label || 'NA';
	};

	const statusEditor = props => {
		return (
			<Dropdown
				value={[props.rowData['inventoryStatus'] || { id: '', label: undefined }]}
				options={statuses}
				onChange={e => onEditorDropdownValueChange(props, e.value[0])}
			/>
		);
	};

	const codeEditor = props => {
		return inputTextEditor(props, 'code');
	};

	const nameEditor = props => {
		return inputTextEditor(props, 'name');
	};

	const priceEditor = props => {
		return inputTextEditor(props, 'price');
	};

	const statusBodyTemplate = rowData => {
		return getStatusLabel(rowData.inventoryStatus);
	};

	return (
		<>
			<DataTable value={products}>
				<Column field="code" header="Code" editor={codeEditor}></Column>
				<Column field="name" header="Name" editor={nameEditor}></Column>
				<Column
					field="inventoryStatus"
					header="Status"
					body={statusBodyTemplate}
					editor={statusEditor}
				></Column>
				<Column field="price" header="Price" editor={priceEditor}></Column>
			</DataTable>
		</>
	);
};

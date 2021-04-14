import React, { useState } from 'react';
import { ISmartProps } from './types';
import { Dropdown } from '../Dropdown';
import { View } from './view';
import { Column } from '../Column';
import { Row } from '../Row';
import { ColumnGroup } from '../Column-group';

export { Column, Row, ColumnGroup };

export const DataTable = (props: ISmartProps) => {
	const { columns, hideColumns } = props;

	const [selectedColumns, setSelectedColumns] = useState(columns);

	const onColumnToggle = (event: any) => {
		const selectedColumns = event.value;
		const orderedSelectedColumns =
			columns &&
			columns.filter((col: any) =>
				selectedColumns.some((sCol: any) => {
					console.log(col, sCol);
					return sCol.id === col.field;
				}),
			);

		setSelectedColumns(orderedSelectedColumns);
	};

	const headerContent = (
		<div style={{ textAlign: 'left', width: '20em' }}>
			<Dropdown
				preset="multi"
				onChange={(e: any) => onColumnToggle(e)}
				value={selectedColumns?.map(value => {
					return { id: value.field, label: value.header };
				})}
				options={columns?.map(value => {
					return { id: value.field, label: value.header };
				})}
			/>
		</div>
	);

	let newProps = { ...props };

	if (hideColumns === 'header') {
		newProps = { ...props, header: headerContent };
	}

	if (hideColumns === 'footer') {
		newProps = { ...props, footer: headerContent };
	}

	const columnComponents =
		selectedColumns &&
		selectedColumns.map(col => {
			return <Column key={col.field} field={col.field} header={col.header} />;
		});

	return (
		<View ref={props.forwardedRef} {...newProps}>
			{props.children}
			{columnComponents && columnComponents}
		</View>
	);
};

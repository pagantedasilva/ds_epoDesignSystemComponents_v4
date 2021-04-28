import React, { forwardRef, useState } from 'react';
import { ISmartProps } from './types';
import { Dropdown } from '../Dropdown';
import { View } from './view';
import { Column } from '../Column';
import { Row } from '../Row';
import { ColumnGroup } from '../Column-group';

export { Column, Row, ColumnGroup };

export type DataTableProps = ISmartProps;
export const _DataTable = (props: ISmartProps, ref: any) => {
	const { columns, hideColumns, forwardedRef } = props;

	const [selectedColumns, setSelectedColumns] = useState(columns);

	const onColumnToggle = (event: any) => {
		const selectedColumns = event.value;
		const orderedSelectedColumns =
			columns &&
			columns.filter((col: any) =>
				selectedColumns.some((sCol: any) => {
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
		<View ref={ref} {...newProps}>
			{props.children}
			{columnComponents && columnComponents}
		</View>
	);
};

export const DataTable = forwardRef(_DataTable);

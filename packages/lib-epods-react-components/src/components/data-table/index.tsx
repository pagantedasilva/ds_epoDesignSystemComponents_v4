import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { Column } from 'primereact/column';
import { Dropdown } from 'components/dropdown';

export const EpoDataTable = (props: ISmartProps) => {
	const { columns, hideColumns, ...rest } = props;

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

		const lala = selectedColumns?.map((value: any) => {
			return { id: value.field, label: value.header };
		});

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

export const DataTable = withPermissions(EpoDataTable);

/***************** */

import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { Column } from 'primereact/column';
import { MultiSelect } from 'primereact/multiselect';

export const EpoDataTable = (props: ISmartProps) => {
	const { columns, hideColumns, ...rest } = props;

	const [selectedColumns, setSelectedColumns] = useState(columns);

	const onColumnToggle = (event: any) => {
		const selectedColumns = event.value;
		const orderedSelectedColumns =
			columns && columns.filter((col: any) => selectedColumns.some((sCol: any) => sCol.field === col.field));

		setSelectedColumns(orderedSelectedColumns);
	};

	const headerContent = (
		<div style={{ textAlign: 'left' }}>
			<MultiSelect
				value={selectedColumns}
				options={columns}
				optionLabel="header"
				onChange={onColumnToggle}
				style={{ width: '20em' }}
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
		<View {...newProps}>
			{props.children}
			{columnComponents && columnComponents}
		</View>
	);
};

export const DataTable = withPermissions(EpoDataTable);

/***************** */

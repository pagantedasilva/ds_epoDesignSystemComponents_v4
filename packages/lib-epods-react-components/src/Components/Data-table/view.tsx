import React from 'react';
import { IDummyProps } from './types';
import { DataTable } from 'primereact/datatable';
// TODO: commented line because pending check the rollup config for sass files for mfe
// import './styles.scss';

export const View = (props: IDummyProps) => {
	const { value, rootref, ...rest } = props;
	return (
		<div data-epo="epo-data-table" className={`epo-data-table ${props.reorderableColumns && 'data-table-reorderable'}`}>
			<DataTable ref={rootref} value={value || []} {...rest} className={props.size == "compact" ? "p-datatable-sm" : ""}></DataTable>
		</div>
	);
};

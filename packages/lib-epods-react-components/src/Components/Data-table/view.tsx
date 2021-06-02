import React, { forwardRef } from 'react';
import { IDummyProps } from './types';
import { DataTable } from 'primereact/datatable';
//import './styles.scss';

export const View = (props: IDummyProps) => {
	const { value, rootref, ...rest } = props;
	return (
		<div data-epo="epo-data-table" className="epo-data-table">
			<DataTable ref={rootref} value={value || []} {...rest}></DataTable>
		</div>
	);
};

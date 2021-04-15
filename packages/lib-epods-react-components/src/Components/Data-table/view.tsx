import React, { forwardRef } from 'react';
import { IDummyProps } from './types';
import { DataTable } from 'primereact/datatable';
//import 'primereact/resources/themes/saga-blue/theme.css';
//import 'primereact/resources/primereact.min.css';
//import 'primeicons/primeicons.css';
import './styles.scss';

const ViewTable = (props: IDummyProps, ref: any) => {
	const { value, ...rest } = props;
	return (
		<div data-epo="epo-data-table" className="epo-data-table">
			<DataTable ref={ref} value={value || []} {...rest}></DataTable>
		</div>
	);
};

export const View = forwardRef(ViewTable);

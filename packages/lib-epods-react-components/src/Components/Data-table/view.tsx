import React from 'react';
import { IDummyProps } from './types';
import { DataTable } from 'primereact/datatable';
// TODO: commented line because pending check the rollup config for sass files for mfe
import './theme.scss';
import './primereact.scss';
import './styles.scss';
import './icons.scss';

export const View = (props: IDummyProps) => {
	const { value, rootref, ...rest } = props;
	return (
		<div data-epo="epo-data-table" className="epo-data-table">
			<DataTable ref={rootref} value={value || []} {...rest}></DataTable>
		</div>
	);
};

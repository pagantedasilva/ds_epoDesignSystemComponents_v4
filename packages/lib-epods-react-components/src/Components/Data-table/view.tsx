import React from 'react';
import { IDummyProps } from './types';
import { DataTable } from 'primereact/datatable';
import * as meta from '../../meta-data.json';

export const View = (props: IDummyProps) => {
	const { value = [], rootref, ...rest } = props;
	return (
		<div
			data-epo={`epo-data-table-${meta.version}`}
			{...{ part: `epo-data-table-${meta.version}` }}
			className={`epo-data-table-${meta.version}`}
		>
			<DataTable
				ref={rootref}
				value={value || []}
				{...rest}
				className={props.size == 'compact' ? 'p-datatable-sm' : ''}
			></DataTable>
		</div>
	);
};

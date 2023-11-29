import { DataTable } from 'primereact/datatable';
import React from 'react';
import * as meta from '../../meta-data.json';
import { Feedback } from '../Feedback';
import { IDummyProps } from './types';

export const View = (props: IDummyProps) => {
	const {
		value = [],
		rootref,
		stripped,
		bordered,
		size,
		emptyMessage,
		verticalHeaderAlignment = 'middle',
		verticalCellAlignment = 'middle',
		rootClassName,
		onAllRowsSelect,
		...rest
	} = props;
	const _stripped = stripped ? 'p-datatable-striped ' : '';
	const _bordered = bordered ? 'p-datatable-gridlines ' : '';
	const _sizesMap = {
		mini: 'p-datatable-xs',
		compact: 'p-datatable-sm',
		default: '',
		large: 'p-datatable-lg',
	};
	const _size = _sizesMap[size || 'default'];

	const _headerAlignment = 'p-datatable-header-' + verticalHeaderAlignment;

	const _cellAlignment = 'p-datatable-cell-' + verticalCellAlignment;

	const feedbackEmptyMessage = (
		<div style={{ display: 'inline-flex' }}>
			<Feedback closeable={false} displayBlock={true} theme="warning" text={emptyMessage as string} children />
		</div>
	);

	return (
		<div
			data-epo={`epo-data-table-${meta.version}`}
			{...{ part: `epo-data-table-${meta.version}` }}
			className={`epo-data-table-${meta.version} ${rootClassName}`}
		>
			<DataTable
				ref={rootref}
				value={value || []}
				{...rest}
				className={`${_stripped} ${_bordered} ${_size} ${_headerAlignment} ${_cellAlignment} ${props.className}`}
				emptyMessage={typeof emptyMessage === 'string' ? feedbackEmptyMessage : emptyMessage}
				onAllRowsSelect={onAllRowsSelect}
			></DataTable>
		</div>
	);
};

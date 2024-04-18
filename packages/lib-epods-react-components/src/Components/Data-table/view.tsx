import { DataTable } from 'primereact/datatable';
import React from 'react';
import meta from '../../meta-data.json';
import { Feedback } from '../Feedback';
import { IDummyProps } from './types';
import SortingNone from '../../Icons/SortingNone';
import ArrowDropDown from '../../Icons/ArrowDropDown';
import ArrowDropUp from '../../Icons/ArrowDropUp';
import ChevronRight from '../../Icons/ChevronRight';
import KeyboardArrowDown from '../../Icons/KeyboardArrowDown';

export const View = (props: IDummyProps) => {
	const { size, emptyMessage, ...rest } = props;
	const ICON_SIZE = 'small';
	const SORT_ICON_CLASS_NAME = 'p-sortable-column-icon ml-s';
	const _sizesMap = {
		mini: 'p-datatable-xs',
		compact: 'p-datatable-sm',
		default: '',
		large: 'p-datatable-lg',
	};
	const _size = _sizesMap[size || 'default'];

	const feedbackEmptyMessage = (
		<div style={{ display: 'inline-flex' }}>
			<Feedback closeable={false} displayBlock={true} theme="warning" text={emptyMessage} children />
		</div>
	);

	const customSortIcon = (options) =>
		options.sorted ? (
			options.sortOrder < 0 ? (
				<ArrowDropDown className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />
			) : (
				<ArrowDropUp className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />
			)
		) : (
			<SortingNone className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />
		);

	return (
		<div
			data-epo={`epo-data-table-${meta.version}`}
			{...{ part: `epo-data-table-${meta.version}` }}
			className={`epo-data-table-${meta.version}`}
		>
			<DataTable
				{...rest}
				sortIcon={customSortIcon}
				collapsedRowIcon={<ChevronRight size={ICON_SIZE} />}
				expandedRowIcon={<KeyboardArrowDown size={ICON_SIZE} />}
				className={`${_size} ${props.className || ''}`}
				emptyMessage={typeof emptyMessage === 'string' ? feedbackEmptyMessage : emptyMessage}
			></DataTable>
		</div>
	);
};

import { DataTable } from 'primereact/datatable';
import React from 'react';
import ArrowDropDown from '../../Icons/ArrowDropDown';
import ArrowDropUp from '../../Icons/ArrowDropUp';
import ChevronRight from '../../Icons/ChevronRight';
import KeyboardArrowDown from '../../Icons/KeyboardArrowDown';
import SortingNone from '../../Icons/SortingNone';
import meta from '../../meta-data.json';
import { Feedback } from '../Feedback';
import { IDummyProps } from './types';
import { getPaginatorTemplate } from '../Paginator/templates';
import { ExtendedPaginatorTemplate } from '../Paginator/types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { size = 'default', className = '', emptyMessage, ...rest } = props;

	const ICON_SIZE = 'small';
	const SORT_ICON_CLASS_NAME = 'p-sortable-column-icon ml-s';
	const _sizesMap = {
		mini: 'p-datatable-xs',
		compact: 'p-datatable-sm',
		default: '',
		large: 'p-datatable-lg',
	};
	const _size = _sizesMap[size];

	const feedbackEmptyMessage = (
		<div style={{ display: 'inline-flex' }}>
			<Feedback closeable={false} displayBlock={true} theme="warning" text={emptyMessage} children />
		</div>
	);
  
	const paginatorTemplate: ExtendedPaginatorTemplate | undefined = getPaginatorTemplate(props.paginatorTemplate);

	const getSortIcon = (sortOrder) => {
		if (sortOrder < 0) {
			return <ArrowDropDown className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />;
		} else {
			return <ArrowDropUp className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />;
		}
	};

	const customSortIcon = (options) => {
		let icon;
		
		if (options.sorted) {
			icon = getSortIcon(options.sortOrder);
		} else {
			icon = <SortingNone className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />;
		}
		
		return icon;
	};

	return (
		<div
			data-epo={`epo-data-table-${meta.version}`}
			{...{ part: `epo-data-table-${meta.version}` }}
			className={`epo-data-table-${meta.version}`}
		>
			{/* Need "@ts-ignore" since issues arise when using "Omit" to override `size` prop */}
			{/* @ts-ignore */}
			<DataTable
				{...rest}
				ref={ref}
				sortIcon={customSortIcon}
				paginatorTemplate={paginatorTemplate}
				collapsedRowIcon={<ChevronRight size={ICON_SIZE} />}
				expandedRowIcon={<KeyboardArrowDown size={ICON_SIZE} />}
				className={`${_size} ${className}`}
				emptyMessage={typeof emptyMessage === 'string' ? feedbackEmptyMessage : emptyMessage}
			></DataTable>
		</div>
	);
});

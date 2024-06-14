import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import ArrowDropDown from '../../Icons/ArrowDropDown';
import ArrowDropUp from '../../Icons/ArrowDropUp';
import SortingNone from '../../Icons/SortingNone';
import meta from '../../meta-data.json';
import { ISmartProps } from './types';

export const View = forwardRef((props: ISmartProps, ref: any) => {
	const { size = 'default', className = '', ...rest } = props;

	const ICON_SIZE = 'small';
	const SORT_ICON_CLASS_NAME = 'p-sortable-column-icon ml-s mb-n-xs';
	const _sizesMap = {
		mini: 'p-treetable-xs ',
		compact: 'p-treetable-sm ',
		default: '',
		large: 'p-treetable-lg ',
	};
	const _size = _sizesMap[size];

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
			data-testid="epo-data-tree"
			data-epo={`epo-data-tree-${meta.version}`}
			{...{ part: `epo-data-tree-${meta.version}` }}
			className={`epo-data-tree-${meta.version}`}
		>
			<TreeTable ref={ref} {...rest} rowHover sortIcon={customSortIcon} className={`${_size} ${className}`}></TreeTable>
		</div>
	);
});

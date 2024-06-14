import React, { forwardRef } from 'react';

import { ChevronDown, ChevronRight } from 'baseui/icon';
import { TreeNode } from 'primereact/treenode';
import { TreeTable, TreeTableTogglerTemplateOptions } from 'primereact/treetable';
import { useStyletron } from 'styletron-react';
import ArrowDropDown from '../../Icons/ArrowDropDown';
import ArrowDropUp from '../../Icons/ArrowDropUp';
import SortingNone from '../../Icons/SortingNone';
import meta from '../../meta-data.json';
import { Button } from '../Button';
import { ISmartProps } from './types';

export const View = forwardRef((props: ISmartProps, ref: any) => {
	const { size = 'default', className = '', ...rest } = props;
	const [css] = useStyletron();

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

	const togglerTemplate = (node: TreeNode, options: TreeTableTogglerTemplateOptions) => {
		return (
			<Button
				className={options.containerClassName}
				style={{ ...options.buttonStyle, padding: 0, marginRight: '4px', minWidth: 0, height: 'inherit' }}
				onClick={options.onClick}
				startEnhancer={options.expanded ? <ChevronDown /> : <ChevronRight />}
				theme="toggle-phantom"
				aria-label={options.expanded ? 'close' : 'open'}
			/>
		);
	};

	return (
		<div
			data-testid="epo-data-tree"
			data-epo={`epo-data-tree-${meta.version}`}
			{...{ part: `epo-data-tree-${meta.version}` }}
			className={`epo-data-tree-${meta.version}`}
		>
			<TreeTable
				ref={ref}
				{...rest}
				rowHover
				sortIcon={customSortIcon}
				className={`${_size} ${className}`}
				togglerTemplate={togglerTemplate}
			></TreeTable>
		</div>
	);
});

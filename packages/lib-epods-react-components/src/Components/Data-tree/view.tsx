import React, { forwardRef } from 'react';

import { TreeNode } from 'primereact/treenode';
import { TreeTable, TreeTableTogglerTemplateOptions } from 'primereact/treetable';
import ArrowDropDown from '../../Icons/ArrowDropDown';
import ArrowDropUp from '../../Icons/ArrowDropUp';
import SortingNone from '../../Icons/SortingNone';
import meta from '../../meta-data.json';
import { Button } from '../Button';
import { getPaginatorTemplate } from '../Paginator/templates';
import { ExtendedPaginatorTemplate } from '../Paginator/types';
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

const paginatorTemplate: ExtendedPaginatorTemplate | undefined = getPaginatorTemplate(props.paginatorTemplate);

	const getSortIcon = (options) => {
		if (options.sorted) {
			return options.sortOrder < 0 ? (
				<ArrowDropDown className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />
			) : (
				<ArrowDropUp className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />
			);
		} else {
			return <SortingNone className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />;
		}
	};

	const customSortIcon = (options) => getSortIcon(options);

	const togglerTemplate = (node: TreeNode, options: TreeTableTogglerTemplateOptions) => {
		return (
			<Button
				className={`${options.containerClassName} p-treetable-toggle`}
				style={{ ...options.buttonStyle }}
				size="large"
				onClick={options.onClick}
				iconBefore={options.expanded ? 'keyboard_arrow_down' : 'keyboard_arrow_right'}
				theme="toggle-phantom"
				aria-label={options.expanded ? 'Close data tree' : 'Open data tree'}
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
				paginatorTemplate={paginatorTemplate}
				sortIcon={customSortIcon}
				className={`${_size} ${className}`}
				togglerTemplate={togglerTemplate}
			></TreeTable>
		</div>
	);
});

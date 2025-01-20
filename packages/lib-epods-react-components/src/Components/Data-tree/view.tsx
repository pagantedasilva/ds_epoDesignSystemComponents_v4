import React, { forwardRef } from 'react';

import { TreeNode } from 'primereact/treenode';
import { TreeTable, TreeTableTogglerTemplateOptions } from 'primereact/treetable';
import meta from '../../meta-data.json';
import { Button } from '../Button';
import { getPaginatorTemplate } from '../Paginator/templates';
import { ExtendedPaginatorTemplate } from '../Paginator/types';
import { ISmartProps } from './types';
import { MIcon } from '../Icon';

export const View = forwardRef((props: ISmartProps, ref: any) => {
  const { size = 'default', className = '', sortingIconHide = false, testId = 'epo-data-tree', ...rest } = props;

  const ICON_SIZE = 'small';
  const SORT_ICON_CLASS_NAME = 'p-sortable-column-icon ml-s mb-n-xs';
  const _sizesMap = {
    mini: 'p-treetable-xs ',
    compact: 'p-treetable-sm ',
    default: '',
    large: 'p-treetable-lg ',
  };
  const _size = _sizesMap[size];
  const _sortingIconHide = sortingIconHide ? ' p-treetable-sorting-icon-hide' : '';
  console.log(props, sortingIconHide, _sortingIconHide);
  
  const paginatorTemplate: ExtendedPaginatorTemplate | undefined = getPaginatorTemplate(props.paginatorTemplate);

  const getSortIcon = (options) => {
    if (options.sorted) {
      return options.sortOrder < 0 ? (
        <MIcon icon="arrow_drop_down" className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />
      ) : (
        <MIcon icon="arrow_drop_up" className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />
      );
    } else {
      return <MIcon icon="sorting_none" className={SORT_ICON_CLASS_NAME} size={ICON_SIZE} />;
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
      data-testid={testId}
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
        className={`${_size} ${className}${_sortingIconHide}`}
        togglerTemplate={togglerTemplate}
      />
    </div>
  );
});

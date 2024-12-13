import React from 'react';
//import { DataTable as BaseDataTable } from 'primereact/datatable';
import { DataTable as BaseDataTable } from '@epo/epods-react-components/lib/Components/Data-table';
import { DataTableProps } from './types';
import * as meta from '../../meta-data.json';

export { Column } from '@epo/epods-react-components/lib/Components/Column';
export const DataTable = React.forwardRef((props: DataTableProps) => {
  const { className, paginator } = props;

  const _paginator = paginator ? { paginator: true, paginatorTemplate: 'ButtonsItemsGoToCorporate' } : {};

  return (
    <div
      data-testid="epo-datatable corporate-paginator"
      data-epo={`epo-datatable-${meta.version}`}
      {...{ part: `epo-datatable-${meta.version}` }}
    >
      <div className={`${className && className} datatable`}>
        <BaseDataTable {...props} className={`epo-datatable`} {..._paginator} />
      </div>
    </div>
  );
});

import React from 'react';
import { DataTable } from 'primereact/datatable';
import { DataTableCorporateProps } from './types';
import * as meta from '../../meta-data.json';

export const DataTableCorporate = React.forwardRef((props: DataTableCorporateProps) => {
  const { className } = props;

  return (
    <div
      data-testid="epo-datatable"
      data-epo={`epo-datatable-${meta.version}`}
      {...{ part: `epo-datatable-${meta.version}` }}
    >
      <div className={`${className && className} datatable`}>
        <DataTable {...props} className={`epo-datatable`} />
      </div>
    </div>
  );
});

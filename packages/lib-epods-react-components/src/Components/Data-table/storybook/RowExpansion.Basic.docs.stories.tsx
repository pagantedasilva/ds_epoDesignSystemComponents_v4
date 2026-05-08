import React, { useState } from 'react';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';
import { DataTable } from '..';
import { Column } from '../../Column';
import { dataCars } from './mockData/exampleData';
import { DataTableExpandedRows, DataTableRowToggleEvent } from 'primereact/datatable';

export default {
  title: 'Information/DataTable/RowExpansion',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Expand = () => {
  const [expandedRows, setExpandedRows] = useState<DataTableExpandedRows>({});
  const expandHandler = (e: DataTableRowToggleEvent) => {
    setExpandedRows(e.data as DataTableExpandedRows);
  };

  const rowExpansionTemplate = () => {
    return (
      <div className="m-xs">
        <PlaceholderComponent />
      </div>
    );
  };

  return (
    <DataTable
      value={dataCars}
      expandedRows={expandedRows}
      onRowToggle={(e: DataTableRowToggleEvent) => expandHandler(e)}
      rowExpansionTemplate={rowExpansionTemplate}
      dataKey="vin"
    >
      <Column expander={true} style={{ width: '48px' }} />
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" />
      <Column field="color" header="Color" />
    </DataTable>
  );
};

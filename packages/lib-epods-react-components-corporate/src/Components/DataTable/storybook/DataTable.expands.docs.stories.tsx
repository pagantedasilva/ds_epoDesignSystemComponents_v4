import React, { useState } from 'react';
import { DataTableCorporate } from '..';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column'
import { CarsData, dataCars } from './mockData/exampleData';
import { DataTableExpandedRows, DataTableRowToggleEvent } from 'primereact/datatable';

export default {
  title: 'Information/DataTable/Expands',
  component: DataTableCorporate,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const RowGroupsExpand = () => {
  const cars = dataCars;

  const [expandedRowGroups, setExpandedRowGroups] = useState<CarsData[]>([]);

  const headerTemplate = (data: CarsData) => {
    return (
      <>
        <span
          style={{
            width: '16px',
            height: '16px',
            backgroundColor: data.color,
            marginRight: '8px',
            display: 'inline-block',
            borderRadius: '4px',
            opacity: '0.6',
          }}
        ></span>
        <span>
          <b>{data.color}</b>
        </span>
      </>
    );
  };

  const calculateCarTotal = (color: string) => {
    return cars ? cars.filter((car) => car.color === color).length : 0;
  };

  const footerTemplate = (car: CarsData) => {
    return (
      <>
        <td colSpan={3} style={{ textAlign: 'right' }}>
          <b>Total colors</b>
        </td>
        <td>
          <b>{calculateCarTotal(car.color)}</b>
        </td>
      </>
    );
  };

  return (
    <div className="card">
      <DataTableCorporate
        value={cars}
        rowGroupMode="subheader"
        groupRowsBy="color"
        showGridlines
        sortMode="single"
        sortField="color"
        sortOrder={1}
        expandableRowGroups
        expandedRows={expandedRowGroups}
        onRowToggle={(e: any) => setExpandedRowGroups(e.data)}
        rowGroupHeaderTemplate={headerTemplate}
        rowGroupFooterTemplate={footerTemplate}
      >
        <Column field="color" header="Color"></Column>
        <Column field="brand" header="Name"></Column>
        <Column field="year" header="Year"></Column>
        <Column field="vin" header="Vin"></Column>
      </DataTableCorporate>
    </div>
  );
};

export const Expand = () => {
  const [expandedRows, setExpandedRows] = useState<DataTableExpandedRows>({});
  const expandHandler = (e: DataTableRowToggleEvent) => {
    setExpandedRows(e.data as DataTableExpandedRows);
  };

  const rowExpansionTemplate = () => {
    return (
      <div style={{ margin: 'var(--epods--space-inset-xs)' }}>
        <PlaceholderComponent />
      </div>
    );
  };

  return (
    <DataTableCorporate
      value={dataCars}
      expandedRows={expandedRows}
      onRowToggle={(e: DataTableRowToggleEvent) => expandHandler(e)}
      rowExpansionTemplate={rowExpansionTemplate}
      dataKey="vin"
    >
      <Column expander={true} style={{ width: '3em' }} />
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" />
      <Column field="color" header="Color" />
    </DataTableCorporate>
  );
};

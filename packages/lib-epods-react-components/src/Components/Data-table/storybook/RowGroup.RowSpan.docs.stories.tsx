import React from 'react';
import { dataCars } from './mockData/exampleData';
import { DataTable } from '..';
import { Column } from '../../Column';
import { DataTableValue } from 'primereact/datatable';

export default {
  title: 'Information/DataTable/RowGroup',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const RowSpan = () => {
  const cars = dataCars;

  const representativeBodyTemplate = (data: DataTableValue) => {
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
        <span>{data.color}</span>
      </>
    );
  };

  return (
    <div className="card">
      <DataTable
        value={cars}
        rowGroupMode="rowspan"
        groupRowsBy="color"
        showGridlines
        sortMode="single"
        sortField="color"
        sortOrder={1}
      >
        <Column header="#" headerStyle={{ width: '48px' }} body={(_data, props) => props.rowIndex + 1}></Column>
        <Column field="color" header="Color" body={representativeBodyTemplate}></Column>
        <Column field="brand" header="Name"></Column>
        <Column field="year" header="Year"></Column>
        <Column field="vin" header="Vin"></Column>
      </DataTable>
    </div>
  );
};

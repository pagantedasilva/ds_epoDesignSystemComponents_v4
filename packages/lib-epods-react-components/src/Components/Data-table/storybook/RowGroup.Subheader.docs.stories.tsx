import React from 'react';
import { Column } from '../../Column';
import { dataCars } from './mockData/exampleData';
import { DataTable } from '..';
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

export const Subheader = () => {
  const cars = dataCars;

  const calculateCarTotal = (name: string) => {
    let total = 0;

    if (cars) {
      cars.forEach((car) => {
        if (car.color === name) {
          total++;
        }
      });
    }

    return total;
  };

  const headerTemplate = (data: any) => {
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

  const footerTemplate = (data: DataTableValue) => {
    return (
      <>
        <td colSpan={3} style={{ textAlign: 'right' }}>
          <b>Total colors</b>
        </td>
        <td>
          <b>{calculateCarTotal(data.color)}</b>
        </td>
      </>
    );
  };

  return (
    <div>
      <div className="card">
        <DataTable
          value={cars}
          rowGroupMode="subheader"
          groupRowsBy="color"
          showGridlines
          sortMode="single"
          sortField="color"
          sortOrder={1}
          rowGroupHeaderTemplate={headerTemplate}
          rowGroupFooterTemplate={footerTemplate}
        >
          <Column field="color" header="Color"></Column>
          <Column field="brand" header="Name"></Column>
          <Column field="year" header="Year"></Column>
          <Column field="vin" header="Vin"></Column>
        </DataTable>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { CarsData, dataCars } from './mockData/exampleData';
import { DataTable } from '..';
import { Column } from '../../Column';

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

export const RowGroups = () => {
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
      <DataTable
        value={cars}
        rowGroupMode="subheader"
        groupRowsBy="color"
        showGridlines
        sortMode="single"
        sortField="color"
        sortOrder={1}
        expandableRowGroups
        expandedRows={expandedRowGroups}
        onRowToggle={(e: { data: CarsData[] }) => setExpandedRowGroups(e.data)}
        rowGroupHeaderTemplate={headerTemplate}
        rowGroupFooterTemplate={footerTemplate}
      >
        <Column field="color" header="Color"></Column>
        <Column field="brand" header="Name"></Column>
        <Column field="year" header="Year"></Column>
        <Column field="vin" header="Vin"></Column>
      </DataTable>
    </div>
  );
};

import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Column } from '../../Column';
import { CarsData, dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/Responsiveness',
  component: DataTable,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Native = () => {
  const vimTemplate = (rowData: CarsData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Vin</span>
        {rowData.vin}
      </React.Fragment>
    );
  };
  const yearTemplate = (rowData: CarsData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Year</span>
        {rowData.year}
      </React.Fragment>
    );
  };
  const brandTemplate = (rowData: CarsData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Brand</span>
        {rowData.brand}
      </React.Fragment>
    );
  };
  const colorTemplate = (rowData: CarsData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Color</span>
        {rowData.color}
      </React.Fragment>
    );
  };

  return (
    <div>
      <DataTable
        value={dataCars}
        paginator
        rows={5}
        paginatorTemplate="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
        emptyMessage="No records found"
      >
        <Column
          field="vin"
          header="Vin"
          body={vimTemplate}
          filter
          filterPlaceholder="Vin starts with"
          style={{ minWidth: '50px' }}
        />
        <Column
          field="year"
          header="Year"
          body={yearTemplate}
          filter
          filterPlaceholder="Year contains"
          style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
        />
        <Column
          field="brand"
          header="Brand"
          body={brandTemplate}
          filter
          filterPlaceholder="Brand contains"
          style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
        />
        <Column
          field="color"
          header="Color"
          body={colorTemplate}
          filter
          filterPlaceholder="Color contains"
          style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
        />
      </DataTable>
    </div>
  );
};

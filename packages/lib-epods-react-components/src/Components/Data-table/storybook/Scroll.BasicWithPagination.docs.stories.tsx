import React from 'react';
import { Primary } from '@storybook/addon-docs';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Column } from '../../Column';
import { CarsData, smallCarDataSet } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/Scroll',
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

export const BasicWithPagination = () => {
  const cars: CarsData[] = smallCarDataSet;
  const header = (
    <div className="p-datatable-title p-datatable-divider">
      <h3>Horizontal and Vertical Scroll with Pagination</h3>
    </div>
  );
  return (
    <DataTable
      header={header}
      value={cars}
      scrollHeight="400px"
      scrollable
      paginator
      paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink NextPageLink LastPageLink RowsPerPageDropdown"
      rows={25}
      rowsPerPageOptions={[5, 10, 25, 50]}
    >
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" />
      <Column field="brand" header="Brand_2" />
      <Column field="brand" header="Brand_3" />
      <Column field="brand" header="Brand_4" />
      <Column field="color" header="Color" />
      <Column field="vin" header="Vin" />
    </DataTable>
  );
};

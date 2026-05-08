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

export const Basic = () => {
  const cars: CarsData[] = smallCarDataSet;
  const header = (
    <div className="p-datatable-title p-datatable-divider">
      <h3>Horizontal and Vertical</h3>
    </div>
  );
  return (
    <DataTable header={header} value={cars} scrollHeight="400px" scrollable>
      <Column field="year" header="Year" style={{ minWidth: '100px' }} />
      <Column field="brand" header="Brand" style={{ minWidth: '350px' }} />
      <Column field="brand" header="Brand_2" style={{ minWidth: '350px' }} />
      <Column field="brand" header="Brand_3" style={{ minWidth: '350px' }} />
      <Column field="brand" header="Brand_4" style={{ minWidth: '350px' }} />
      <Column field="color" header="Color" style={{ minWidth: '150px' }} />
      <Column field="vin" header="Vin" style={{ minWidth: '150px' }} />
    </DataTable>
  );
};

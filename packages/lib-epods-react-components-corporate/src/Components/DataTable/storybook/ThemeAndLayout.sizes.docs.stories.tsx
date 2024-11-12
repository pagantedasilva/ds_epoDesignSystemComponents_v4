import React from 'react';
import { DataTableCorporate } from '..';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/ThemeAndLayout/Sizes',
  component: DataTableCorporate,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Sizes = () => {
  return (
    <div className="p-s">
      <h4>Mini size</h4>
      <DataTableCorporate value={dataCars.slice(0, 4)} size="mini">
        <Column field="brand" header="Brand" style={{ width: '200px' }} />
        <Column field="year" header="Year" style={{ width: '200px' }} />
        <Column field="color" header="Color" />
      </DataTableCorporate>
      <br />
      <h4>Compact size</h4>
      <DataTableCorporate value={dataCars.slice(0, 4)} size="compact">
        <Column field="brand" header="Brand" style={{ width: '220px' }} />
        <Column field="year" header="Year" style={{ width: '220px' }} />
        <Column field="color" header="Color" />
      </DataTableCorporate>
      <br />
      <h4>Default size</h4>
      <DataTableCorporate value={dataCars.slice(0, 4)}>
        <Column field="brand" header="Brand" style={{ width: '240px' }} />
        <Column field="year" header="Year" style={{ width: '240px' }} />
        <Column field="color" header="Color" />
      </DataTableCorporate>
      <h4>Large size</h4>
      <DataTableCorporate value={dataCars.slice(0, 4)} size="large">
        <Column field="brand" header="Brand" style={{ width: '250px' }} />
        <Column field="year" header="Year" style={{ width: '250px' }} />
        <Column field="color" header="Color" />
      </DataTableCorporate>
    </div>
  );
};

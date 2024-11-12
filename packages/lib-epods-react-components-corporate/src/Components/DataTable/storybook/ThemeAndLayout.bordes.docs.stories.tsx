import React from 'react';
import { DataTableCorporate } from '..';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/ThemeAndLayout/Borders',
  component: DataTableCorporate,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Borders = () => {
  return (
    <DataTableCorporate value={dataCars} showGridlines className="m-s">
      <Column field="vin" header="Vin" style={{ width: '240px' }} />
      <Column field="year" header="Year" style={{ width: '240px' }} />
      <Column field="brand" header="Brand" style={{ width: '240px' }} />
      <Column field="color" header="Color" />
    </DataTableCorporate>
  );
};

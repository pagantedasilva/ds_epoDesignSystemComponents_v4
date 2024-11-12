import React from 'react';
import { DataTableCorporate } from '..';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/ThemeAndLayout/Stripped',
  component: DataTableCorporate,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Stripped = () => {
  return (
    <DataTableCorporate value={dataCars} stripedRows className="m-s">
      <Column field="vin" header="Vin" style={{ width: '240px' }} />
      <Column field="year" header="Year" style={{ width: '240px' }} />
      <Column field="brand" header="Brand" style={{ width: '240px' }} />
      <Column field="color" header="Color" />
    </DataTableCorporate>
  );
};

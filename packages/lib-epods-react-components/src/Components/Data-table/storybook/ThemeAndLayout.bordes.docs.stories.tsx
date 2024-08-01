import React, { useRef, useEffect, useState } from 'react';
import { Column } from '../../Column';
import { dataCars, data, leads, sales, scrollData } from './mockData/exampleData';
import { DataTable } from '..';

export default {
  title: 'Information/DataTable/ThemeAndLayout/Borders',
  component: DataTable,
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
    <DataTable value={dataCars} showGridlines className="m-s">
      <Column field="vin" header="Vin" style={{ width: '240px' }} />
      <Column field="year" header="Year" style={{ width: '240px' }} />
      <Column field="brand" header="Brand" style={{ width: '240px' }} />
      <Column field="color" header="Color" />
    </DataTable>
  );
};

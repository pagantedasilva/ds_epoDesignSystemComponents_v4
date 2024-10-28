import React, { useRef, useEffect, useState } from 'react';
import { Column } from '../../Column';
import { dataCars, data, leads, sales, scrollData } from '../exampleData';
import { DataTable } from '..';

export default {
  title: 'Information/DataTable/ThemeAndLayout/Sizes',
  component: DataTable,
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
      <DataTable value={dataCars.slice(0, 4)} size="mini">
        <Column field="brand" header="Brand" style={{ width: '200px' }} />
        <Column field="year" header="Year" style={{ width: '200px' }} />
        <Column field="color" header="Color" />
      </DataTable>
      <br />
      <h4>Compact size</h4>
      <DataTable value={dataCars.slice(0, 4)} size="compact">
        <Column field="brand" header="Brand" style={{ width: '220px' }} />
        <Column field="year" header="Year" style={{ width: '220px' }} />
        <Column field="color" header="Color" />
      </DataTable>
      <br />
      <h4>Default size</h4>
      <DataTable value={dataCars.slice(0, 4)}>
        <Column field="brand" header="Brand" style={{ width: '240px' }} />
        <Column field="year" header="Year" style={{ width: '240px' }} />
        <Column field="color" header="Color" />
      </DataTable>
      <h4>Large size</h4>
      <DataTable value={dataCars.slice(0, 4)} size="large">
        <Column field="brand" header="Brand" style={{ width: '250px' }} />
        <Column field="year" header="Year" style={{ width: '250px' }} />
        <Column field="color" header="Color" />
      </DataTable>
    </div>
  );
};

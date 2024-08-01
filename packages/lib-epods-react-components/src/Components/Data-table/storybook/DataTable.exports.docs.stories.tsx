import React, { useRef, useEffect, useState } from 'react';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { dataCars, data, leads, sales, scrollData } from '../exampleData';
import { DataTable } from '..';

export default {
  title: 'Information/DataTable/Export',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Example = () => {
  const cars = dataCars;
  const dt = useRef<any>(null);

  const onExport = () => {
    dt.current.exportCSV();
  };

  const header = (
    <div style={{ textAlign: 'left' }}>
      <Button className="mr-s" iconAfter="file_download" text="Export" theme="toggle" onClick={onExport}></Button>
    </div>
  );

  return (
    <div>
      <div className="card">
        <DataTable value={cars} header={header} ref={dt}>
          <Column field="vin" header="Vin"></Column>
          <Column field="brand" header="Brand"></Column>
          <Column field="color" header="Color"></Column>
          <Column field="year" header="Year"></Column>
        </DataTable>
      </div>
    </div>
  );
};

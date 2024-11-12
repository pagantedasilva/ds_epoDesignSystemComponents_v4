import React, { useRef } from 'react';
import { DataTableCorporate } from '..';
import { Button } from '../../Button';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column'
import { dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/Export',
  component: DataTableCorporate,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Export = () => {
  const cars = dataCars;
  const dt = useRef<any>(null);

  const onExport = () => {
    dt.current.exportCSV();
  };

  const header = (
    <div style={{ textAlign: 'left' }}>
      <Button className="mr-s" iconAfter="file_download" /*text="Export"  theme="toggle" */ onClick={onExport}>Export</Button>
    </div>
  );

  return (
    <div>
      <div className="card">
        <DataTableCorporate value={cars} header={header} ref={dt}>
          <Column field="vin" header="Vin"></Column>
          <Column field="brand" header="Brand"></Column>
          <Column field="color" header="Color"></Column>
          <Column field="year" header="Year"></Column>
        </DataTableCorporate>
      </div>
    </div>
  );
};

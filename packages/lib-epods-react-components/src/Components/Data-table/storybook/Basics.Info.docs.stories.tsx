import React from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/Basics',
  component: DataTable,
};

export const Info = () => {
  return (
    <DataTable value={dataCars}>
      <Column
        field="vin"
        header="Lorem Ipsum is simply dummy text of the printing and typesetting industry"
        className="w-25"
        sortable
      />
      {['year', 'brand', 'color'].map((field) => (
        <Column
          key={field}
          field={field}
          header={field.charAt(0).toUpperCase() + field.slice(1)}
          className="w-25"
          sortable
        />
      ))}
    </DataTable>
  );
};

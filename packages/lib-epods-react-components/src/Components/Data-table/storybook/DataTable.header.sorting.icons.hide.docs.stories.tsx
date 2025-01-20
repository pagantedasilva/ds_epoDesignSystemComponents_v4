import { Primary } from '@storybook/addon-docs/blocks';
import React from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Column } from '../../Column';
import { dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/SortingIconHide',
  component: DataTable,
  argTypes: {},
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

export const Example = () => {
  return (
    <>
      <div className="p-datatable-title p-datatable-divider">
        <h3>Header with Hidden Sorting Icons</h3>
      </div>
      <div className="resizable border border-light p-m">
        <DataTable value={dataCars} sortMode="multiple" sortingIconHide={true}>
          <Column
            field="brand"
            header="Brand of the World Wide Known Cars"
            className="border-right border-light"
            sortable
            style={{ width: '120px' }}
          />
          <Column field="year" header="Year" className="border-right border-light" sortable />
          <Column field="color" header="Color" className="border-right border-light" sortable />
          <Column field="vin" header="Vin" className="border-right border-light" sortable />
        </DataTable>
      </div>
    </>
  );
};

import React from 'react';
import { Column } from '../../Column';
import { dataCars } from '../exampleData';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
  title: 'Information/DataTable/CompactHeader',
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
        <h3>Compact Header for Sortable Columns</h3>
      </div>
      <div className="resizable border border-light p-m">
        <DataTable value={dataCars} sortMode="multiple" compactHeader={true}>
          {Object.keys(dataCars[0]).map((key) => (
            <Column
              field={key}
              header={key.charAt(0).toUpperCase() + key.slice(1)}
              sortable
              className="border-right border-light"
              key={key}
            />
          ))}
        </DataTable>
      </div>
    </>
  );
};

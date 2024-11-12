import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { DataTableCorporate } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';

import { dataCars } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/Responsivenesss/Native',
  component: DataTableCorporate,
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

export const Native = () => {
  const vimTemplate = (rowData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Vin</span>
        {rowData.vin}
      </React.Fragment>
    );
  };
  const yearTemplate = (rowData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Year</span>
        {rowData.year}
      </React.Fragment>
    );
  };
  const brandTemplate = (rowData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Brand</span>
        {rowData.brand}
      </React.Fragment>
    );
  };
  const colorTemplate = (rowData) => {
    return (
      <React.Fragment>
        <span className="p-column-title">Color</span>
        {rowData.color}
      </React.Fragment>
    );
  };

  return (
    <div>
      <DataTableCorporate value={dataCars} paginator emptyMessage="No records found">
        <Column
          field="vin"
          header="Vin"
          body={vimTemplate}
          filter
          filterPlaceholder="Vin starts with"
          style={{ minWidth: '50px' }}
        />
        <Column
          field="year"
          header="Year"
          body={yearTemplate}
          filter
          filterPlaceholder="Year contains"
          style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
        />
        <Column
          field="brand"
          header="Brand"
          body={brandTemplate}
          filter
          filterPlaceholder="Brand contains"
          style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
        />
        <Column
          field="color"
          header="Color"
          body={colorTemplate}
          filter
          filterPlaceholder="Color contains"
          style={{ width: '150px', minWidth: '100px', maxWidth: '100%' }}
        />
      </DataTableCorporate>
    </div>
  );
};

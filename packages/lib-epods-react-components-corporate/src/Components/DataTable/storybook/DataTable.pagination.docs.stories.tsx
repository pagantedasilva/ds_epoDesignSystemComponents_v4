import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { CarsData, bigCarDataSet } from './mockData/exampleData';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/DataTable/Pagination',
  component: DataTable,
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
  /* argTypes: argTypes,
  args: {
    story: 'prod',
  }, */
};

export const Basic = () => {
  const dataCars: CarsData[] = bigCarDataSet;

  return (
    <DataTable
      value={dataCars}
      paginator
      paginatorTemplate="ButtonsItemsGoToCorporate"
      rows={5}
      rowsPerPageOptions={[5, 10, 25, 50]}
    >
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" />
      <Column field="color" header="Color" />
    </DataTable>
  );
};
export const Template = ({ paginatorTemplate = 'ButtonsItemsGoToCorporate', paginator }: any) => {
  const dataCars: CarsData[] = bigCarDataSet;

  return (
    <DataTable
      value={dataCars}
      paginator
      rows={5}
      rowsPerPageOptions={[5, 10, 25, 50]}
      tableStyle={{ minWidth: '50rem' }}
      paginatorTemplate={paginatorTemplate}
      currentPageReportTemplate="{first} to {last} of {totalRecords}" /* paginatorLeft={paginatorLeft} paginatorRight={paginatorRight} */
    >
      <Column field="vin" header="VIn" style={{ width: '25%' }} />
      <Column field="year" header="Year" style={{ width: '25%' }} />
      <Column field="brand" header="Brand" style={{ width: '25%' }} />
      <Column field="color" header="Color" style={{ width: '25%' }} />
    </DataTable>
  );
};

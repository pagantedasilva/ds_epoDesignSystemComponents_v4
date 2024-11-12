import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { DataTableCorporate } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column'
import { CarsData, bigCarDataSet } from './mockData/exampleData';
import { Dropdown } from '../../Dropdown';

interface Option {
  readonly id?: string | number;
  readonly label?: React.ReactNode;
  readonly disabled?: boolean;
  readonly clearableValue?: boolean;
  readonly isCreatable?: boolean;
  readonly __optgroup?: string;
  [others: string]: any;
}

type Value = ReadonlyArray<Option>;

export default {
  title: 'Information/DataTable/Pagination',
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

export const Basic = () => {
  const dataCars: CarsData[] = bigCarDataSet;

  return (
    <DataTableCorporate value={dataCars} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]}>
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" />
      <Column field="color" header="Color" />
    </DataTableCorporate>
  );
};

export const Templates = () => {
  const dataCars: CarsData[] = bigCarDataSet;
  const options = [
    { label: 'Label', id: 'Label' },
    { label: 'LabelBorder', id: 'LabelBorder' },
    { label: 'GoTo', id: 'GoTo' },
    { label: 'GoToBorder', id: 'GoToBorder' },
    { label: 'GoToLabel', id: 'GoToLabel' },
    { label: 'GoToLabelBorder', id: 'GoToLabelBorder' },
    { label: 'ButtonsItemsGoToCorporate', id: 'ButtonsItemsGoToCorporate' },
    { label: 'ButtonsItemsGoTo', id: 'ButtonsItemsGoTo' },
    { label: 'ButtonsItemsGoToBorder', id: 'ButtonsItemsGoToBorder' },
    { label: 'ItemsLabel', id: 'ItemsLabel' },
    { label: 'ItemsLabelBorder', id: 'ItemsLabelBorder' },
    { label: 'Toolbar', id: 'Toolbar' },
  ];
  const [paginatorTemplate, setPaginatorTemplate] = useState<Value>([options[0]]);

  return (
    <>
      <div style={{ width: '300px' }}>
        <Dropdown
          className="mb-s"
          value={paginatorTemplate}
          options={options}
          onChange={(params) => setPaginatorTemplate(params.value)}
        />
      </div>

      <DataTableCorporate
        value={dataCars}
        paginator
        rows={5}
        rowsPerPageOptions={[5, 10, 25, 50]}
        tableStyle={{ minWidth: '50rem' }}
        paginatorTemplate={paginatorTemplate[0].id as string}
      >
        <Column field="vin" header="Vin" />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTableCorporate>
    </>
  );
};

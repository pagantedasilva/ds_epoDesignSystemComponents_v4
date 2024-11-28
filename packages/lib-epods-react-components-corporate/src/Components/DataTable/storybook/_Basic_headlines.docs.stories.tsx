import { Primary } from '@storybook/addon-docs';
import React, { ReactNode, useEffect, useState } from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { useStyletron } from 'styletron-react';

export default {
  title: 'Information/DataTable/Variants',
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
};

export const headlines = () => {
  const [css] = useStyletron();

  const dataAttributes = [
    { vin: '000', name: <h3 className="m-0">Attribute info as headline 3</h3>, cost: '10,00' },
    { vin: '000', name: <h4 className="m-0">Attribute info as headline 4</h4>, cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: <h4 className="m-0">Attribute info as headline 4</h4>, cost: '10,00' },
    { vin: '000', name: <h5 className="m-0">Attribute info as headline 4</h5>, cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: <h4 className="m-0">Attribute info as headline 4</h4>, cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
  ];

  return (
    <DataTable value={dataAttributes} tableStyle={{ minWidth: '50rem' }}>
      <Column className={css({ width: '100px' })} field="vin" header="Code"></Column>
      <Column field="name" header="Name of fee"></Column>
      <Column className={css({ width: '200px', textAlign: 'right' })} field="cost" header="EUR"  alignHeader='right' ></Column>
    </DataTable>
  );
};

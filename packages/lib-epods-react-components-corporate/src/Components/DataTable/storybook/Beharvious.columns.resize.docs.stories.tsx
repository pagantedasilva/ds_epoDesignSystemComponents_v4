import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { DataTableCorporate } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { H2, TParagraph } from '@epo/epods-react-components/lib/Components/Typography';

export default {
  title: 'Information/DataTable/Behaviors',
  component:DataTableCorporate,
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

export const ColumnsResize = () => {
  const dataCars = [
    { brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
    { brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
    { brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
    { brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
    { brand: 'Mercedes Mercedes Mercedes Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
    { brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' },
    { brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' },
    { brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
    { brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
    { brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
  ];

  const brandBody = (value) => {
    return (
      <TParagraph truncate={1} className="m-0 d-block">
        {value.brand}
      </TParagraph>
    );
  };

  return (
    <>
      <H2>Fit mode</H2>
      <DataTableCorporate value={dataCars} resizableColumns scrollable scrollHeight={'300px'}>
        <Column field="vin" header="Vin" style={{ width: 'auto' }} />
        <Column field="year" header="Year" style={{ width: '100px' }} />
        <Column field="brand" header="Brand" style={{ width: '200px' }} body={brandBody} />
        <Column field="color" header="Color" style={{ width: '200px' }} className="no-resizable" />
      </DataTableCorporate>
      <br />
      <H2>Expand mode</H2>
      <DataTableCorporate
        value={dataCars}
        resizableColumns
        columnResizeMode="expand"
        scrollable
        scrollHeight={'300px'}
        style={{ width: 'fit-content' }}
      >
        <Column field="vin" header="Vin" style={{ width: '80px' }} />
        <Column field="year" header="Year" style={{ width: '100px' }} />
        <Column field="brand" header="Brand" style={{ width: 'auto' }} body={brandBody} />
        <Column field="color" header="Color" style={{ width: '200px' }} className="no-resizable" />
      </DataTableCorporate>
    </>
  );
};

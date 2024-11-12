import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { DataTableCorporate } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { CarsData } from './mockData/exampleData';
import { DataTableSelectionSingleChangeEvent } from 'primereact/datatable';
import { Toggle } from '../../Toggle';

export default {
  title: 'Information/DataTable/Selection/Radio',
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

export const Radio = () => {
  const [selectedCar, setSelectedCar] = useState<CarsData | undefined>(undefined);
  const [rowSelection, setRowSelection] = useState(false);

  const dataCars: CarsData[] = [
    { brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
    { brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
    { brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
    { brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
    { brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
    { brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' },
    { brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' },
    { brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
    { brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
    { brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
  ];

  /**
   * When using (selectionMode="single | radiobutton") the selection will return a single element
   */
  const displaySelection = (data?: CarsData) => {
    return data ? (
      <div style={{ textAlign: 'left' }}>
        Selected Car: {`${data.vin} - ${data.year} - ${data.brand} - ${data.color}`}
      </div>
    ) : (
      <div style={{ textAlign: 'left' }}>No Selection</div>
    );
  };

  return (
    <div>
      <Toggle checked={rowSelection} labelPlacement="right" onChange={(e) => setRowSelection(e.target.checked)}>
        Allow row selection
      </Toggle>
      <DataTableCorporate
        value={dataCars}
        footer={displaySelection(selectedCar)}
        selection={selectedCar}
        selectionMode={rowSelection ? 'single' : 'radiobutton'}
        onSelectionChange={(e: DataTableSelectionSingleChangeEvent<CarsData[]>) => setSelectedCar(e.value)}
      >
        <Column selectionMode="single" style={{ width: '3em' }} />
        <Column field="vin" header="Vin" />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTableCorporate>
    </div>
  );
};

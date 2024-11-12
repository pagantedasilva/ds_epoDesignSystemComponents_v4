import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { DataTableCorporate } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { Toggle } from '../../Toggle';
import { CarsData } from './mockData/exampleData';
import { DataTableSelectionMultipleChangeEvent } from 'primereact/datatable';

export default {
  title: 'Information/DataTable/Selection/Multiple',
  component:  DataTableCorporate,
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

export const Multiple = () => {
  const [selectedCars, setSelectedCars] = useState<CarsData[]>([]);
  const [dragSelection, setDragSelection] = useState(false);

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
   * When using (selectionMode="multiple") the selection will return an array
   */
  const displaySelection = (data: CarsData[]) => {
    return data?.length > 0 ? (
      <ul style={{ textAlign: 'left', margin: 0 }}>
        {data.map((car, _i) => (
          <li key={car.vin}>{`${car.vin} - ${car.year} - ${car.brand} +- ${car.color}`}</li>
        ))}
      </ul>
    ) : (
      <div style={{ textAlign: 'left' }}>No Selection</div>
    );
  };

  return (
    <div>
      <Toggle checked={dragSelection} labelPlacement="right" onChange={(e) => setDragSelection(e.target.checked)}>
        Drag selection
      </Toggle>
      < DataTableCorporate
        value={dataCars}
        selectionMode="multiple"
        footer={displaySelection(selectedCars)}
        selection={selectedCars}
        onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<CarsData[]>) => setSelectedCars(e.value)}
        style={{ marginTop: '2em' }}
        metaKeySelection={false}
        dragSelection={dragSelection}
      >
        <Column field="vin" header="Vin" />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </ DataTableCorporate>
    </div>
  );
};

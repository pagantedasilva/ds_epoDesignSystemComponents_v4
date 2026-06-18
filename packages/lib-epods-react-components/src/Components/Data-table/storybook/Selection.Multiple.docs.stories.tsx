import React, { useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Toggle } from '../../Toggle';
import { CarsData } from './mockData/exampleData';
import { DataTableSelectionMultipleChangeEvent } from 'primereact/datatable';
import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { displaySelectionCount } from './helpers';

export default {
  title: 'Information/DataTable/Selection',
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

export const Multiple = () => {
  const [selectedCars, setSelectedCars] = useState<CarsData[]>([]);
  const [dragSelection, setDragSelection] = useState(false);
  const selectionEmpty = setSelectedCars.length === 0;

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

  const header = (
    <>
      <div className="p-datatable-title d-md-flex justify-content-md-between align-items-md-center ">
        <h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
      </div>
      <div className="border-top border-ds-light d-flex pt-m mx-n-l px-l align-items-center">
        {displaySelectionCount(selectedCars)}

        <Button iconBefore="get_app" theme="tertiary" className="mx-s" disabled={selectionEmpty}>
          Download
        </Button>
      </div>
    </>
  );

  return (
    <div>
      <Toggle checked={dragSelection} labelPlacement="right" onChange={(e) => setDragSelection(e.target.checked)}>
        Drag selection
      </Toggle>
      <DataTable
        value={dataCars}
        selectionMode="multiple"
        header={header}
        selection={selectedCars}
        onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<CarsData[]>) => setSelectedCars(e.value)}
        className="mt-l"
        metaKeySelection={false}
        dragSelection={dragSelection}
      >
        <Column field="vin" header="Vin" />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTable>
    </div>
  );
};

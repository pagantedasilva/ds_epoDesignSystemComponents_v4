import React, { useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { CarsData } from './mockData/exampleData';
import { DataTableSelectionMultipleChangeEvent, DataTableValueArray } from 'primereact/datatable';
import { Toggle } from '../../Toggle';
import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { DemoTableTitleWithSearch, checkboxColumnProps, displaySelectionCount } from './helpers';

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

export const Checkbox = () => {
  const [selectedCars, setSelectedCars] = useState<DataTableValueArray>([]);
  const [rowSelection, setRowSelection] = useState(false);
  const [dragSelection, setDragSelection] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);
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

  const isAllSelected = selectedCars.length === dataCars.length && dataCars.length > 0;
  const isIndeterminate = selectedCars.length > 0 && selectedCars.length < dataCars.length;

  /**
   * When using (selectionMode="multiple | checkbox") the selection will return an array
   */

  const header = (
    <>
      <DemoTableTitleWithSearch setGlobalFilter={setGlobalFilter} />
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
      <div className="mb-s d-block d-md-none">
        <Toggle
          className="mr-s"
          checked={rowSelection}
          labelPlacement="right"
          onChange={(e) => setRowSelection(e.target.checked)}
          aria-labelledby="select-label"
        >
          <span id="select-label">Allow row selection</span>
        </Toggle>
        <Toggle
          checked={dragSelection}
          labelPlacement="right"
          onChange={(e) => setDragSelection(e.target.checked)}
          aria-labelledby="drag-label"
        >
          <span id="drag-label">Drag selection</span>
        </Toggle>
      </div>

      <DataTable
        value={dataCars}
        header={header}
        globalFilter={globalFilter}
        selection={selectedCars}
        selectionMode={rowSelection ? 'multiple' : 'checkbox'}
        dragSelection={dragSelection}
        onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<CarsData[]>) => setSelectedCars(e.value)}
      >
        <Column
          {...checkboxColumnProps({
            isAllSelected,
            isIndeterminate,
            selectedRows: selectedCars,
            setSelectedRows: setSelectedCars,
            tableData: dataCars,
            dataKey: 'vin',
          })}
        />
        <Column field="vin" header="Vin" />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTable>
    </div>
  );
};

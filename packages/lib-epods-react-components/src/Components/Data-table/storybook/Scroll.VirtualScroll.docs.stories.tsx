import { Primary } from '@storybook/addon-docs';
import { DataTableSelectionSingleChangeEvent } from 'primereact/datatable';
import React, { useState } from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Column } from '../../Column';
import { Toggle } from '../../Toggle';
import { CarsData, giantCarDataSet, midCarDataSet } from './mockData/exampleData';

export default {
  title: 'Information/DataTable/Scroll',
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

export const VirtualScrolling = () => {
  const [cars, setCars] = useState<CarsData[]>(giantCarDataSet);
  const [selectedCar, setSelectedCar] = useState<CarsData | undefined>(undefined);
  const [hasVirtualScroll, setHasVirtualScroll] = useState(true);

  return (
    <div className="d-flex flex-column">
      <p>Changing the toggle might cause the page to freeze some seconds due to the large amount of data</p>
      <div className="mb-s">
        <Toggle
          className="mr-s"
          checked={hasVirtualScroll}
          labelPlacement="right"
          onChange={(e) => {
            const checked = e.target.checked;
            setCars(checked ? giantCarDataSet : midCarDataSet);
            setHasVirtualScroll(checked);
          }}
        >
          Virtual scroll
        </Toggle>
      </div>

      <DataTable
        value={cars}
        scrollable
        scrollHeight="400px"
        selection={selectedCar}
        virtualScrollerOptions={hasVirtualScroll ? { itemSize: 46 } : undefined}
        onSelectionChange={(e: DataTableSelectionSingleChangeEvent<CarsData[]>) => setSelectedCar(e.value)}
      >
        <Column selectionMode="single" style={{ width: '5%' }} header={<span className="sr-only">Select</span>} />
        <Column field="number" header="#" style={{ width: '5%' }} />
        <Column field="year" header="Year" style={{ width: '20%' }} />
        <Column field="brand" header="Brand" style={{ width: '20%' }} />
        <Column field="color" header="Color" style={{ width: '25%' }} />
        <Column field="vin" header="Vin" style={{ width: '25%' }} />
      </DataTable>
    </div>
  );
};

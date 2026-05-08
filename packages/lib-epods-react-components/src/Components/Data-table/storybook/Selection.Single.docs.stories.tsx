import React, { useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { CarsData, dataCars } from './mockData/exampleData';
import { DataTableSelectionSingleChangeEvent } from 'primereact/datatable';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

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

export const Single = () => {
  const [selectedCar, setSelectedCar] = useState<CarsData | undefined>(undefined);

  /**
   * When using (selectionMode="single") the selection will return a single element
   */
  const displaySelection = (data?: CarsData) => {
    return data ? (
      <div style={{ textAlign: 'left' }} aria-live="polite">
        Selected Car: {`${data.vin} - ${data.year} - ${data.brand} - ${data.color}`}
      </div>
    ) : (
      <div style={{ textAlign: 'left' }}>No Selection</div>
    );
  };

  return (
    <DataTable
      value={dataCars}
      selectionMode="single"
      footer={displaySelection(selectedCar)}
      selection={selectedCar}
      onSelectionChange={(e: DataTableSelectionSingleChangeEvent<CarsData[]>) => setSelectedCar(e.value)}
      aria-label="Please select a record"
    >
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" />
      <Column field="color" header="Color" />
    </DataTable>
  );
};

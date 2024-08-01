import { Primary } from '@storybook/addon-docs';
import { DataTableSelectionSingleChangeEvent } from 'primereact/datatable';
import React, { useState } from 'react';
import { DataTable } from '..';
import LockOpen from '@epo/epods-svg-icons/lib/Icons/LockOpen';
import LockOutline from '@epo/epods-svg-icons/lib/Icons/LockOutline';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { Toggle } from '../../Toggle';
import { CarsData, giantCarDataSet, midCarDataSet, smallCarDataSet } from './mockData/exampleData';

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

export const Basic = () => {
  const cars: CarsData[] = smallCarDataSet;
  const header = (
    <div className="p-datatable-title p-datatable-divider">
      <h3>Horizontal and Vertical</h3>
    </div>
  );
  return (
    <DataTable header={header} value={cars} scrollHeight="400px" scrollable>
      <Column field="year" header="Year" style={{ minWidth: '100px' }} />
      <Column field="brand" header="Brand" style={{ minWidth: '350px' }} />
      <Column field="brand" header="Brand_2" style={{ minWidth: '350px' }} />
      <Column field="brand" header="Brand_3" style={{ minWidth: '350px' }} />
      <Column field="brand" header="Brand_4" style={{ minWidth: '350px' }} />
      <Column field="color" header="Color" style={{ minWidth: '150px' }} />
      <Column field="vin" header="Vin" style={{ minWidth: '150px' }} />
    </DataTable>
  );
};

export const Frozen = () => {
  const [customers, setCustomers] = useState(smallCarDataSet);
  const [lockedCustomers, setLockedCustomers] = useState([]);

  const lockTemplate = (rowData, options) => {
    const icon = options.frozenRow ? <LockOutline /> : <LockOpen />;
    const disabled = options.frozenRow ? false : lockedCustomers.length >= 2;

    return (
      <Button
        aria-label="lock row"
        endEnhancer={icon}
        disabled={disabled}
        theme="tertiary"
        onClick={() => toggleLock(rowData, options.frozenRow, options.rowIndex)}
      />
    );
  };

  const toggleLock = (data, frozen, index) => {
    let _lockedCustomers, _unlockedCustomers;

    if (frozen) {
      _lockedCustomers = lockedCustomers.filter((c, i) => i !== index);
      _unlockedCustomers = [...customers, data];
    } else {
      _unlockedCustomers = customers.filter((c, i) => i !== index);
      _lockedCustomers = [...lockedCustomers, data];
    }

    _unlockedCustomers.sort((val1, val2) => {
      return val1.id < val2.id ? -1 : 1;
    });

    setLockedCustomers(_lockedCustomers);
    setCustomers(_unlockedCustomers);
  };

  return (
    <DataTable
      value={customers}
      frozenValue={lockedCustomers}
      scrollHeight="400px"
      scrollable
      style={{ width: '600px' }}
    >
      <Column field="year" header="Year" style={{ minWidth: '100px' }} className="border-right border-light" frozen />
      <Column field="brand" header="Brand" style={{ minWidth: '350px' }} />
      <Column field="color" header="Color" style={{ minWidth: '350px' }} />
      <Column field="color" header="Color2" style={{ minWidth: '350px' }} />
      <Column field="color" header="Color3" style={{ minWidth: '150px' }} />
      <Column
        style={{ flex: '0 0 4rem', minWidth: '50px' }}
        body={lockTemplate}
        frozen
        className="border-left border-light"
        alignFrozen="right"
      ></Column>
    </DataTable>
  );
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
        <Column selectionMode="single" style={{ width: '5%' }} />
        <Column field="number" header="#" style={{ width: '5%' }} />
        <Column field="year" header="Year" style={{ width: '20%' }} />
        <Column field="brand" header="Brand" style={{ width: '20%' }} />
        <Column field="color" header="Color" style={{ width: '25%' }} />
        <Column field="vin" header="Vin" style={{ width: '25%' }} />
      </DataTable>
    </div>
  );
};

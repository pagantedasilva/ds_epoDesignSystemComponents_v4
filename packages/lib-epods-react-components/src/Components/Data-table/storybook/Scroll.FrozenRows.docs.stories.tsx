import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { DataTable } from '..';
import { LockOpen } from '@epo/epods-svg-icons/lib/Icons/LockOpen';
import { LockOutline } from '@epo/epods-svg-icons/lib/Icons/LockOutline';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { CarsData, smallCarDataSet } from './mockData/exampleData';
import { ColumnBodyOptions } from 'primereact/column';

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

export const Frozen = () => {
  const [customers, setCustomers] = useState(smallCarDataSet);
  const [lockedCustomers, setLockedCustomers] = useState<CarsData[]>([]);

  const lockTemplate = (rowData: CarsData, options: ColumnBodyOptions) => {
    const icon = options.frozenRow ? <LockOutline /> : <LockOpen />;
    const disabled = options.frozenRow ? false : lockedCustomers.length >= 2;

    return (
      <Button
        aria-label="lock row"
        endEnhancer={icon}
        disabled={disabled}
        theme="tertiary"
        onClick={() => toggleLock(rowData, options.rowIndex, options.frozenRow)}
      />
    );
  };

  const toggleLock = (data: CarsData, index: number, frozen?: boolean) => {
    let newLockedCustomers, newUnlockedCustomers;

    if (frozen) {
      newLockedCustomers = lockedCustomers.filter((c, i) => i !== index);
      newUnlockedCustomers = [...customers, data];
    } else {
      newUnlockedCustomers = customers.filter((c, i) => i !== index);
      newLockedCustomers = [...lockedCustomers, data];
    }
    newUnlockedCustomers.sort((val1, val2) => {
      return val1.year < val2.year ? -1 : 1;
    });

    setLockedCustomers(newLockedCustomers);
    setCustomers(newUnlockedCustomers);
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
        style={{ flex: '0 0 64px', minWidth: '50px' }}
        body={lockTemplate}
        frozen
        className="border-left border-light"
        alignFrozen="right"
      ></Column>
    </DataTable>
  );
};

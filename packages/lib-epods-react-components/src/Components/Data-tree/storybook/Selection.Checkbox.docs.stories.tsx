import React, { useState } from 'react';
import { Column, DataTree } from '..';

import { cars } from './exampleData';

export default {
  title: 'Information/DataTree/Selection/Checkbox',
  component: DataTree,
};

export const Checkbox = () => {
  const [selectedNodeKeys, setSelectedNodeKeys] = useState<any>(null);

  return (
    <>
      <h3>Checkbox</h3>
      <DataTree
        value={cars}
        selectionMode="checkbox"
        selectionKeys={selectedNodeKeys}
        onSelectionChange={(e: any) => setSelectedNodeKeys(e.value)}
      >
        <Column field="vin" header="Vin" expander />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTree>
    </>
  );
};

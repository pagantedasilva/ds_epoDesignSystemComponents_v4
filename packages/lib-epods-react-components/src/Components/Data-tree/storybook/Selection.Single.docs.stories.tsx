import React, { useState } from 'react';
import { Column, DataTree } from '..';

import { cars } from './exampleData';

export default {
  title: 'Information/DataTree/Selection/Single',
  component: DataTree,
};

export const Single = () => {
  const [selectedNodeKey, setSelectedNodeKey] = useState<any>(null);

  return (
    <>
      <h3>Single</h3>
      <DataTree
        value={cars}
        selectionMode="single"
        selectionKeys={selectedNodeKey}
        onSelectionChange={(e: any) => setSelectedNodeKey(e.value)}
      >
        <Column field="vin" header="Vin" expander />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTree>
    </>
  );
};

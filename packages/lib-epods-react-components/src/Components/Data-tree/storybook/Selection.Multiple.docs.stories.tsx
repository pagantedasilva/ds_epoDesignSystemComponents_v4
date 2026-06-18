import React, { useState } from 'react';
import { Column, DataTree } from '..';

import { cars } from './exampleData';

export default {
  title: 'Information/DataTree/Selection/Multiple',
  component: DataTree,
};

export const Multiple = () => {
  const [selectedNodeKeys, setSelectedNodeKeys] = useState<any>(null);

  return (
    <>
      <h3>Multiple</h3>
      <DataTree
        value={cars}
        selectionMode="multiple"
        selectionKeys={selectedNodeKeys}
        onSelectionChange={(e: any) => setSelectedNodeKeys(e.value)}
        metaKeySelection={false}
      >
        <Column field="vin" header="Vin" expander />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTree>
    </>
  );
};

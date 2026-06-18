import React from 'react';
import { Column, DataTree } from '..';
import { folderStructureData } from './exampleData';

export default {
  title: 'Information/DataTree/ReorderableColumns',
  component: DataTree,
};

export const ReorderableColumns = () => {
  return (
    <DataTree value={folderStructureData} reorderableColumns>
      <Column field="name" header="Name" expander></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
    </DataTree>
  );
};

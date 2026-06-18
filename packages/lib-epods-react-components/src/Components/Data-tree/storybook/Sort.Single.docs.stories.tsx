import React from 'react';
import { Column, DataTree } from '..';
import { folderStructureData } from './exampleData';

export default {
  title: 'Information/DataTree/Sort/SingleColumn',
  component: DataTree,
};

export const SingleColumn = () => {
  return (
    <>
      <h3>Single sort</h3>
      <DataTree value={folderStructureData} defaultSortOrder={-1}>
        <Column field="name" header="Name" expander sortable></Column>
        <Column field="size" header="Size" sortable></Column>
        <Column field="type" header="Type" sortable></Column>
      </DataTree>
    </>
  );
};

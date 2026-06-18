import React from 'react';
import { Column, DataTree } from '..';
import { folderStructureData } from './exampleData';

export default {
  title: 'Information/DataTree/Sort/SortingIconHide',
  component: DataTree,
};

export const SortingIconHide = () => {
  return (
    <DataTree value={folderStructureData} sortingIconHide={true} sortMode="multiple">
      <Column field="name" header="Name" expander sortable></Column>
      <Column field="size" header="Size" sortable></Column>
      <Column field="type" header="Type" sortable></Column>
    </DataTree>
  );
};

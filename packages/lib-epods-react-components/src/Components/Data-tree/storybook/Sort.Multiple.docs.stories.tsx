import React from 'react';
import { Column, DataTree } from '..';
import { folderStructureData } from './exampleData';

export default {
  title: 'Information/DataTree/Sort/MultipleColumns',
  component: DataTree,
};

export const MultipleColumns = () => {
  return (
    <>
      <h3>Multiple sort</h3>
      <DataTree value={folderStructureData} sortMode="multiple" defaultSortOrder={-1} sortingIconHide={true}>
        <Column field="name" header="Name" expander sortable></Column>
        <Column field="size" header="Size" sortable></Column>
        <Column field="type" header="Type" sortable></Column>
      </DataTree>
    </>
  );
};

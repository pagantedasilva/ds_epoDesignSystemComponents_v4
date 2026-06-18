import React from 'react';
import { Column, DataTree } from '..';
import { folderStructureData } from './exampleData';

export default {
  title: 'Information/DataTree/Info',
  component: DataTree,
};

export const Info = (props: any) => {
  return (
    <DataTree value={folderStructureData} {...props}>
      <Column
        field="name"
        header="Lorem Ipsum is simply dummy text of the printing and typesetting industry"
        expander
      ></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
    </DataTree>
  );
};

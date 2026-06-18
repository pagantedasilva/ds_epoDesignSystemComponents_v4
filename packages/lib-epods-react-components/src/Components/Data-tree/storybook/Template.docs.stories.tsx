import React from 'react';
import { Column, DataTree } from '..';
import { folderStructureData } from './exampleData';
import { Button } from '../../Button';

export default {
  title: 'Information/DataTree/Template',
  component: DataTree,
};

export const Template = () => {
  const actionTemplate = () => {
    return (
      <div>
        <Button aria-label="edit" iconBefore="edit"></Button>
      </div>
    );
  };
  const header = (
    <div className="p-treetable-title p-treetable-divider">
      <h3>Responsive TreeTable</h3>
    </div>
  );

  const footer = (
    <div style={{ textAlign: 'left' }}>
      <Button aria-label="menu" iconBefore="menu" />
    </div>
  );
  return (
    <DataTree value={folderStructureData} header={header} footer={footer}>
      <Column field="name" header="Name" expander></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
      <Column body={actionTemplate} style={{ textAlign: 'center', width: '8em' }} />
    </DataTree>
  );
};

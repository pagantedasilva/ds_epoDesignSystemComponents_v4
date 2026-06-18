import React, { useState } from 'react';
import { Column, DataTree } from '..';
import { folderStructureData } from './exampleData';
import { Button } from '../../Button';

export default {
  title: 'Information/DataTree/Selection/SelectAll',
  component: DataTree,
};

export const SelectAll = () => {
  const [nodes, setNodes] = useState(folderStructureData);
  const [selectedNodeKeys, setSelectedNodeKeys] = useState<any>({});
  let auxSelect = {};

  const selectAllNodes = () => {
    auxSelect = {};
    nodes.forEach((node) => recursiveSelection(node));
    setSelectedNodeKeys(auxSelect);
  };

  const unselectAllNodes = () => setSelectedNodeKeys([]);

  const recursiveSelection = (node: (typeof folderStructureData)[number]) => {
    auxSelect[node.key] = {
      checked: true,
      partialChecked: false,
    };

    if (node.children) {
      node.children.forEach((child) => {
        recursiveSelection(child as (typeof folderStructureData)[number]);
      });
    }
  };
  return (
    <>
      <div className="mb-m">
        <Button onClick={selectAllNodes} className="mr-m">
          Select All
        </Button>
        <Button onClick={unselectAllNodes}>Unselect All</Button>
      </div>

      <DataTree
        selectionMode="checkbox"
        value={nodes}
        selectionKeys={selectedNodeKeys}
        onSelectionChange={(e) => setSelectedNodeKeys(e.value)}
      >
        <Column field="name" header="Name" expander></Column>
        <Column field="size" header="Size"></Column>
        <Column field="type" header="Type"></Column>
      </DataTree>
    </>
  );
};

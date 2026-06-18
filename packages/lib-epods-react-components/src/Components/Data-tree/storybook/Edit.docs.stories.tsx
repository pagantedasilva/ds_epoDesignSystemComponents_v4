import React, { useEffect, useState } from 'react';
import { DataTree } from '..';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { folderStructureData } from './exampleData';

export default {
  title: 'Information/DataTree/Edit',
  component: DataTree,
};

const EditDemo = (props: any) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(props.value);
  }, [props.value]);

  const findNodeByKey = (nodes: any, key: string) => {
    const path = key.split('-');
    let node;
    while (path.length) {
      const list: any = node ? node.children : nodes;
      node = list[Number.parseInt(path[0], 10)];
      path.shift();
    }
    return node;
  };

  const onEditorValueChange = (props: any, value: string) => {
    const newNodes = structuredClone(data);
    const editedNode = findNodeByKey(newNodes, props.node.key);
    editedNode.data[props.field] = value;
    setData(newNodes);
  };
  const inputTextEditor = (props: any, field: string) => {
    return (
      <Input
        type="text"
        value={props.node.data[field]}
        onChange={(e: any) => onEditorValueChange(props, (e.target as HTMLInputElement).value)}
      />
    );
  };
  const sizeEditor = (props: any) => {
    return inputTextEditor(props, 'size');
  };
  const typeEditor = (props: any) => {
    return inputTextEditor(props, 'type');
  };

  return (
    <DataTree value={data}>
      <Column field="name" header="Name" expander style={{ height: '3.5em' }}></Column>
      <Column field="size" header="Size" editor={sizeEditor} style={{ height: '3.5em' }}></Column>
      <Column field="type" header="Type" editor={typeEditor} style={{ height: '3.5em' }}></Column>
    </DataTree>
  );
};

export const Edit = () => {
  return <EditDemo value={folderStructureData} />;
};

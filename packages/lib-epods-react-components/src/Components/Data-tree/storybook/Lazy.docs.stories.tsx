import React, { useEffect, useState } from 'react';
import { DataTree } from '..';
import { Column } from '../../Column';

export default {
  title: 'Information/DataTree/LazyLoad',
  component: DataTree,
};

export const LazyLoad = () => {
  const [nodes, setNodes] = useState<any>([]);
  const [first, setFirst] = useState<any>(0);
  const [rows, setRows] = useState<any>(10);
  const [loading, setLoading] = useState<any>(true);

  const loadNodes = (first: any, rows: any) => {
    const nodes: any = [];

    for (let i = 0; i < rows; i++) {
      const node = {
        key: first + i,
        data: {
          name: 'Item ' + (first + i),
          size: Math.floor(Math.random() * 1000) + 1 + 'kb',
          type: 'Type ' + (first + i),
        },
        leaf: false,
      };

      nodes.push(node);
    }

    return nodes;
  };
  useEffect(() => {
    setLoading(false);
    setNodes(loadNodes(first, rows));
  }, [first, rows]);

  const onExpand = (event: any) => {
    if (!event.node.children) {
      setLoading(true);

      setTimeout(() => {
        setLoading(false);
        const lazyNode = { ...event.node };

        lazyNode.children = [
          {
            data: {
              name: lazyNode.data.name + ' - 0',
              size: Math.floor(Math.random() * 1000) + 1 + 'kb',
              type: 'File',
            },
          },
          {
            data: {
              name: lazyNode.data.name + ' - 1',
              size: Math.floor(Math.random() * 1000) + 1 + 'kb',
              type: 'File',
            },
          },
        ];

        const nodesData = nodes.map((node: any) => {
          if (node.key === event.node.key) {
            node = lazyNode;
          }

          return node;
        });
        setLoading(false);
        setNodes(nodesData);
      }, 250);
    }
  };

  const onPage = (event: any) => {
    setLoading(true);

    //imitate delay of a backend call
    setTimeout(() => {
      setFirst(event.first);
      setRows(event.rows);
      setNodes(loadNodes(event.first, event.rows));
      setLoading(false);
    }, 500);
  };
  return (
    <DataTree value={nodes} lazy onPage={onPage} onExpand={onExpand} loading={loading}>
      <Column field="name" header="Name" expander></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
    </DataTree>
  );
};

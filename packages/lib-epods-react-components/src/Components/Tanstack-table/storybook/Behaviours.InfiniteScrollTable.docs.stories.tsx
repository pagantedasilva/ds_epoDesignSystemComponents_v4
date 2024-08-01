import React, { useState, useCallback } from 'react';
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';

export default {
  title: 'Experimental/Tanstack/InfiniteScrollTable',
  component: InfiniteScrollTable,
  argTypes: {},
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: ``,
      },
      description: {
        component: '',
      },
    },
  },
};

type Data = {
  id: number;
  name: string;
  age: number;
  taskName: string;
};

const generateData = (start: number, end: number): Data[] =>
  Array.from({ length: end - start }, (_, index) => ({
    id: start + index,
    name: `Person ${start + index}`,
    age: Math.floor(Math.random() * 60) + 20,
    taskName: `Task ${start + index}`,
  }));

const columns: ColumnDef<Data>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'age', header: 'Age' },
  { accessorKey: 'taskName', header: 'Task' },
];

export function InfiniteScrollTable() {
  const [data, setData] = useState<Data[]>(generateData(1, 50));
  const [isLoading, setIsLoading] = useState(false);

  const fetchMoreData = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      const moreData = generateData(data.length + 1, data.length + 50);
      setData((prevData) => [...prevData, ...moreData]);
      setIsLoading(false);
    }, 1000);
  }, [data]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (!isLoading) {
      fetchMoreData();
    }
  };

  const table = useReactTable<Data>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div style={{ height: '400px', width: '500px', overflowY: 'auto' }} onScroll={handleScroll}>
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
          {isLoading && (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: 'center' }}>
                Loading...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

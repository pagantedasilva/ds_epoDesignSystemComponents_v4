import React, { useState } from 'react';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  SortingState,
  getSortedRowModel,
} from '@tanstack/react-table';
import { MIcon } from '../../Icon';

export default {
  title: 'Experimental/Tanstack/SortingTable',
  component: <SortingTable />,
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

const mockData: Data[] = [
  { id: 1, name: 'Alice', age: 30, taskName: 'Search' },
  { id: 2, name: 'Bob', age: 25, taskName: 'Further Action' },
  { id: 3, name: 'Charlie', age: 35, taskName: 'Intention to Grant' },
];

const columns: ColumnDef<Data>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'age', header: 'Age' },
  { accessorKey: 'taskName', header: 'Task' },
];

export function SortingTable() {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable<Data>({
    data: mockData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
  });

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id} onClick={header.column.getToggleSortingHandler()} style={{ cursor: 'pointer' }}>
                {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                {header.column.getCanSort() && (
                  <MIcon
                    style={{ fontSize: '22px' }}
                    icon={
                      header.column.getIsSorted()
                        ? header.column.getIsSorted() === 'desc'
                          ? 'arrow_drop_down'
                          : 'arrow_drop_up'
                        : ''
                    }
                  />
                )}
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
      </tbody>
    </table>
  );
}

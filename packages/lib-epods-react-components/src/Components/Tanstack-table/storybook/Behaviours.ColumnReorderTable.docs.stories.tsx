import React, { useEffect, useMemo, useState } from 'react';
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';

import SettingsPanel from './Components/SettingsPanel';
import { DropdownButton } from '../../Dropdown-button';

export default {
  title: 'Experimental/Tanstack/ColumnReorderTable',
  component: ColumnReorderTable,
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

export function ColumnReorderTable() {
  const [columnOrder, setColumnOrder] = useState<string[]>(columns.map((col) => col.id || ''));
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);

  const initialHiddenColumns = useMemo(() => {
    return columns
      .map((col: any) => col.accessorKey || '')
      .filter((colId) => !['id', 'name', 'age', 'taskName'].includes(colId));
  }, []);

  useEffect(() => {
    setHiddenColumns(initialHiddenColumns);
  }, [initialHiddenColumns]);

  const toggleColumnVisibility = (columnId: string) => {
    setHiddenColumns((prev) =>
      prev.includes(columnId) ? prev.filter((col) => col !== columnId) : [...prev, columnId]
    );
  };

  const reorderColumns = (newOrder) => {
    const fixedColumns = ['select'];
    const otherColumns = newOrder.filter((id) => !fixedColumns.includes(id));
    setColumnOrder([...fixedColumns, ...otherColumns]);
  };

  const table = useReactTable<Data>({
    data: mockData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnOrder,
      columnVisibility: hiddenColumns.reduce(
        (acc, columnId) => {
          acc[columnId] = false;
          return acc;
        },
        {} as Record<string, boolean>
      ),
    },
  });

  return (
    <div>
      <DropdownButton
        icon="settings_outline"
        size="compact"
        aria-label="settings"
        theme="secondary"
        translate={undefined}
        iconChevron={false}
        style={{ height: '25px', width: '26px' }}
        nestedComponent={
          <div className="d-flex flex-column bg-light p-s">
            <SettingsPanel
              allColumns={table.getAllColumns()}
              hiddenColumns={hiddenColumns}
              toggleColumnVisibility={toggleColumnVisibility}
              reorderColumns={reorderColumns}
              orientation="vertical"
            />
          </div>
        }
      />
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
        </tbody>
      </table>
    </div>
  );
}

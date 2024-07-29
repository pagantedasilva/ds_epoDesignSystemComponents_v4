import React, { useState } from 'react';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable
} from '@tanstack/react-table';

import ColumnColorPickerPanel from '../Components/ColumnColorPickerPanel';
import RowColorPickerPanel from '../Components/RowColorPickerPanel';

export default {
  title: 'Experimental/Tanstack/ColorPickerTable',
  component: ColorPickerTable,
  argTypes: {},
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
        code: ``
      },
      description: {
        component: ''
      }
    }
  }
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
  { id: 3, name: 'Charlie', age: 35, taskName: 'Intention to Grant' }
];

const columns: ColumnDef<Data>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'age', header: 'Age' },
  { accessorKey: 'taskName', header: 'Task' }
];

const taskTypeToDefaultColor = {
  Search: '#CCFFCC',
  'Further Action': '#FFCCCC',
  'Intention to Grant': '#CCFFFF'
};

const getContrastingTextColor = (bgColor: string) => {
  const hex = bgColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const contrast =
    r * 0.299 + g * 0.587 + b * 0.114 > 186 ? '#000000' : '#ffffff';

  return contrast;
};

export function ColorPickerTable() {
  const [columnColors, setColumnColors] = useState<{ [key: string]: string }>(
    {}
  );
  const [rowColors, setRowColors] = useState<{ [key: string]: string }>(
    taskTypeToDefaultColor
  );

  const handleColumnColorChange = (columnId: string, color: string) => {
    setColumnColors(prevColors => ({
      ...prevColors,
      [columnId]: color
    }));
  };

  const handleRowColorChange = (taskType: string, color: string) => {
    setRowColors(prevColors => ({
      ...prevColors,
      [taskType]: color
    }));
  };

  const table = useReactTable<Data>({
    data: mockData,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <div>
      <ColumnColorPickerPanel
        columns={table.getAllColumns()}
        onChangeColor={handleColumnColorChange}
      />
      <RowColorPickerPanel
        taskKeys={Object.keys(taskTypeToDefaultColor)}
        onChangeColor={handleRowColorChange}
        rowColors={rowColors}
      />
      <table>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  style={{ backgroundColor: columnColors[header.column.id] || '' }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr
              key={row.id}
              style={{
                backgroundColor: rowColors[row.original.taskName] || ''
              }}
            >
              {row.getVisibleCells().map(cell => (
                <td
                  key={cell.id}
                  style={{
                    color: getContrastingTextColor(
                      rowColors[row.original.taskName] || ''
                    )
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

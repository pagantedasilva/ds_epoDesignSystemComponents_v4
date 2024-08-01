import React, { useEffect, useCallback, useMemo, useState } from 'react';
import { ColumnDef, flexRender, getCoreRowModel, useReactTable, Row } from '@tanstack/react-table';

export default {
  title: 'Experimental/Tanstack/ConditionalColoringTable',
  component: ConditionalColoringTable,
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

export function ConditionalColoringTable() {
  type ExampleData = {
    id: number;
    name: string;
    age: number;
  };

  const columns: ColumnDef<ExampleData>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: 'age',
      header: 'Age',
      cell: () => <></>,
    },
  ];

  const items: ExampleData[] = Array.from({ length: 1000 }, (_, index) => ({
    id: index + 1,
    name: `Name ${index + 1}`,
    age: 20 + (index % 50),
  }));

  return <GenericTable columns={columns} items={items} />;
}

// Utility function to get contrasting text color based on background color
const getContrastingTextColor = (bgColor: string) => {
  const hex = bgColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const contrast = r * 0.299 + g * 0.587 + b * 0.114 > 186 ? '#000000' : '#ffffff';

  return contrast;
};

// Utility function to render cells with conditional styling
const renderCellWithConditionalStyling = (columnId: string, cellContext: any) => {
  if (columnId === 'age') {
    const age = cellContext.row.original.age;
    const bgColor = age % 2 === 0 ? 'green' : 'orange';

    return { age, bgColor };
  }

  return { age: undefined, bgColor: '' };
};

type GenericTableProps<T> = {
  columns: ColumnDef<T, any>[];
  items: T[];
  onRowClick?: (row: Row<T>) => void;
};

function GenericTable<T>({ columns, items, onRowClick }: GenericTableProps<T>) {
  const [focusedRowIndex, setFocusedRowIndex] = useState<number | null>(null);
  const [activeRowIndex, setActiveRowIndex] = useState<number | null>(0);

  const table = useReactTable<T>({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
    defaultColumn: {
      size: 150,
      minSize: 50,
      maxSize: 250,
    },
  });

  const { rows } = table.getRowModel();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        setFocusedRowIndex((prevIndex) => (prevIndex === null ? 0 : Math.min(prevIndex + 1, rows.length - 1)));
      } else if (event.key === 'ArrowUp') {
        setFocusedRowIndex((prevIndex) => (prevIndex === null ? 0 : Math.max(prevIndex - 1, 0)));
      } else if (event.key === 'Enter' && focusedRowIndex !== null) {
        setActiveRowIndex(focusedRowIndex);
        onRowClick?.(rows[focusedRowIndex]);
      }
    },
    [focusedRowIndex, rows, onRowClick]
  );

  // Attach keyboard event listeners
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  // Memoize column size variables for grid layout
  const columnSizeVars = useMemo(() => {
    const headers = table.getFlatHeaders();
    const colSizes: { [key: string]: number } = {};
    headers.forEach((header) => {
      colSizes[`--header-${header.id}-size`] = header.getSize();
      colSizes[`--col-${header.column.id}-size`] = header.column.getSize();
    });
    return colSizes;
  }, [table.getState().columnSizing]);

  // Define grid template columns for table layout
  const gridTemplateColumns = table
    .getFlatHeaders()
    .map((header) => `minmax(0, var(--header-${header.id}-size) * 1px)`)
    .join(' ');

  return (
    <div style={{ height: '500px', width: '500px', overflow: 'auto', position: 'relative' }}>
      <h3 className="h3">Render age cell to green if it's divisible by 2, otherwise orange</h3>
      <div
        style={{
          ...columnSizeVars,
          width: table.getTotalSize(),
          gridTemplateColumns,
        }}
      >
        <table
          style={{
            borderCollapse: 'collapse',
            tableLayout: 'fixed',
            width: '100%',
            fontFamily: 'var(--epods--font-base)',
            fontSize: 'var(--epods--font-size-p)',
            fontWeight: 100,
            lineHeight: 'var(--epods--line-height-p)',
            display: 'grid',
          }}
        >
          <thead
            style={{
              borderBottom: '1px solid var(--epods--color-border-light)',
              display: 'grid',
              position: 'sticky',
              top: 0,
              zIndex: 1,
            }}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} style={{ display: 'flex', width: '100%' }}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{
                      background: 'var(--epods--color-bg-heading)',
                      border: 'none',
                      borderBottom: 0,
                      color: 'var(--epods--color-text-primary)',
                      padding: 'var(--epods--space-inset-xs)',
                      textAlign: 'left',
                      fontWeight: 600,
                      width: `calc(var(--header-${header.id}-size) * 1px)`,
                      position: 'relative',
                      display: 'flex',
                    }}
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        onClick={header.column.getToggleSortingHandler()}
                        style={{
                          userSelect: header.column.getCanSort() ? 'none' : 'unset',
                          cursor: header.column.getCanSort() ? 'pointer' : 'none',
                          height: 'fit-content',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                        }}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </div>
                    )}
                    <div
                      onDoubleClick={() => header.column.resetSize()}
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`resizer ${header.column.getIsResizing() ? 'isResizing' : ''}`}
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '2px',
                        height: '100%',
                        cursor: 'col-resize',
                        zIndex: 1,
                        background: header.column.getIsResizing()
                          ? 'var(--epods--color-border-active)'
                          : 'var(--epods--color-border-light)',
                      }}
                    />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((rowItem) => {
              const row = rows[rowItem.index] as Row<T>;
              const isFocussed = rowItem.index === focusedRowIndex;
              const isActive = rowItem.index === activeRowIndex;

              return (
                <tr
                  key={row.id}
                  onClick={() => {
                    setActiveRowIndex(rowItem.index);
                    onRowClick?.(row);
                  }}
                  style={{
                    backgroundColor: isActive
                      ? 'var(--epods--color-bg-active)'
                      : isFocussed
                        ? 'var(--epods--color-bg-hover)'
                        : '',
                  }}
                  tabIndex={0}
                  onFocus={() => setFocusedRowIndex(rowItem.index)}
                  onMouseEnter={() => setFocusedRowIndex(rowItem.index)}
                >
                  {row.getVisibleCells().map((cell) => {
                    const { age, bgColor } = renderCellWithConditionalStyling(cell.column.id, cell.getContext());

                    return (
                      <td
                        key={cell.id}
                        style={{
                          borderBottom:
                            !isActive && !isFocussed ? '1px solid var(--epods--color-border-light)' : 'none',
                          padding: 'var(--epods--space-inset-xs)',
                          position: 'relative',
                          width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
                          backgroundColor: bgColor || 'inherit',
                        }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        <span
                          className="mr-xs d-block text-right text-bold"
                          style={{
                            color: getContrastingTextColor(bgColor),
                          }}
                        >
                          {age}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

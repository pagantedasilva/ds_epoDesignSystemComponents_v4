import React, { useMemo, useRef } from 'react';
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';

export default {
  title: 'Experimental/Tanstack/VirtualizedTable',
  component: VirtualizedTable,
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

export function VirtualizedTable() {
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
      cell: (info) => info.getValue(),
    },
  ];

  const items: ExampleData[] = Array.from({ length: 1000 }, (_, index) => ({
    id: index + 1,
    name: `Name ${index + 1}`,
    age: 20 + (index % 50),
  }));

  return <VirtualizedTableExample columns={columns} items={items} height="400px" itemHeight={35} />;
}

type VirtualizedTableProps<T> = {
  columns: ColumnDef<T, any>[];
  items: T[];
  height?: string;
  itemHeight?: number;
  onRowClick?: (row: T) => void;
};

function VirtualizedTableExample<T>({
  columns,
  items,
  height = '100%',
  itemHeight = 35,
  onRowClick,
}: VirtualizedTableProps<T>) {
  const parentRef = useRef<HTMLDivElement>(null);

  const table = useReactTable<T>({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: 'onChange',
    defaultColumn: {
      size: 150,
      minSize: 50,
      maxSize: 250,
    },
  });

  const { rows } = table.getRowModel();

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => itemHeight,
    getScrollElement: () => parentRef.current,
    measureElement:
      typeof window !== 'undefined' && navigator.userAgent.indexOf('Firefox') === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 10,
  });

  const columnSizeVars = useMemo(() => {
    const headers = table.getFlatHeaders();
    const colSizes: { [key: string]: number } = {};
    headers.forEach((header) => {
      colSizes[`--header-${header.id}-size`] = header.getSize();
      colSizes[`--col-${header.column.id}-size`] = header.column.getSize();
    });
    return colSizes;
  }, [table.getState().columnSizing]);

  const gridTemplateColumns = table
    .getFlatHeaders()
    .map((header) => `minmax(0, var(--header-${header.id}-size) * 1px)`)
    .join(' ');

  return (
    <div ref={parentRef} style={{ height, width: '500px', overflow: 'auto', position: 'relative' }}>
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
          <thead>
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
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              position: 'relative',
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index];

              return (
                <tr
                  data-index={virtualRow.index}
                  key={row.id}
                  style={{
                    position: 'absolute',
                    transform: `translateY(${virtualRow.start}px)`,
                    width: '100%',
                  }}
                  onClick={() => onRowClick?.(row.original)}
                >
                  {row.getVisibleCells().map((cell) => {
                    return (
                      <td
                        key={cell.id}
                        style={{
                          padding: 'var(--epods--space-inset-xs)',
                          position: 'relative',
                          width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
                        }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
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

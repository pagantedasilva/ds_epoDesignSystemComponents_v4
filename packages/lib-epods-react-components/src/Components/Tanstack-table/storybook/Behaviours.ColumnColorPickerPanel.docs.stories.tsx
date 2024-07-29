import React, { useEffect, useCallback, useState, useMemo } from 'react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  Row,
  ColumnDef
} from '@tanstack/react-table';
import { Button } from '../../Button';
import { Popover } from '../../Popover';
import { Input } from '../../Input';

export default {
  title: 'Experimental/Tanstack/ColumnColorPickerTable',
  component: ColumnColorPickerTable,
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

export function ColumnColorPickerTable() {
  type ExampleData = {
    id: number;
    name: string;
    age: number;
  };

  const columns: ColumnDef<ExampleData>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
      cell: info => info.getValue()
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: info => info.getValue()
    },
    {
      accessorKey: 'age',
      header: 'Age',
      cell: info => info.getValue()
    }
  ];

  const items: ExampleData[] = Array.from({ length: 1000 }, (_, index) => ({
    id: index + 1,
    name: `Name ${index + 1}`,
    age: 20 + (index % 50)
  }));

  return <GenericTable columns={columns} items={items} />;
}

const getContrastingTextColor = (bgColor: string) => {
  const hex = bgColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const contrast =
    r * 0.299 + g * 0.587 + b * 0.114 > 186 ? '#000000' : '#ffffff';

  return contrast;
};

interface ColorPickerPanelProps {
  columns: any[];
  onChangeColor: (columnId: string, color: string) => void;
}

const ColumnColorPickerPanel: React.FC<ColorPickerPanelProps> = ({
  columns,
  onChangeColor
}) => {
  const [isOpenPopover, setIsOpenPopover] = useState<boolean>(false);
  const [selectedColors, setSelectedColors] = useState<{
    [key: string]: string;
  }>({});

  const handleColorChange = (columnId: string, color: string) => {
    setSelectedColors(prevColors => ({
      ...prevColors,
      [columnId]: color
    }));
    onChangeColor(columnId, color);
  };

  return (
    <Popover
      isOpen={isOpenPopover}
      inverted
      size="large"
      placement="bottom"
      content={
        <div>
          <div className="mb-xs" style={{ textAlign: 'center' }}>
            Column Background Color Preferences
          </div>
          <div
            className="border border-light rounded py-m position-relative p-xs"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              height: '200px',
              overflow: 'auto'
            }}
          >
            {columns.map(column => (
              <div
                key={column.id}
                style={{
                  margin: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end'
                }}
              >
                <label>{column.columnDef.header}</label>
                <Input
                  type="color"
                  size="compact"
                  value={selectedColors[column.id] || '#ffffff'}
                  onChange={e => handleColorChange(column.id, e.target.value)}
                  translate={undefined}
                />
              </div>
            ))}
          </div>
        </div>
      }
      onClickOutside={() => setIsOpenPopover(false)}
      onClick={() => setIsOpenPopover(true)}
      onEsc={() => setIsOpenPopover(false)}
    >
      <Button
        theme="tertiary"
        className="m-xs"
        iconBefore="colorize"
        aria-label="colorize columns"
        data-qa="colorize_columns"
        text="Column color picker"
      />
    </Popover>
  );
};

type GenericTableProps<T> = {
  columns: ColumnDef<T, any>[];
  items: T[];
  onRowClick?: (row: Row<T>) => void;
};

function GenericTable<T>({ columns, items, onRowClick }: GenericTableProps<T>) {
  const [focusedRowIndex, setFocusedRowIndex] = useState<number | null>(null);
  const [activeRowIndex, setActiveRowIndex] = useState<number | null>(0);
  const [columnColors, setColumnColors] = useState<{ [key: string]: string }>(
    {}
  );

  const handleColorChange = (columnId: string, color: string) => {
    setColumnColors(prevColors => ({
      ...prevColors,
      [columnId]: color
    }));
  };

  const table = useReactTable<T>({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
    defaultColumn: {
      size: 150,
      minSize: 50,
      maxSize: 250
    }
  });

  const { rows } = table.getRowModel();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        setFocusedRowIndex(prevIndex =>
          prevIndex === null ? 0 : Math.min(prevIndex + 1, rows.length - 1)
        );
      } else if (event.key === 'ArrowUp') {
        setFocusedRowIndex(prevIndex =>
          prevIndex === null ? 0 : Math.max(prevIndex - 1, 0)
        );
      } else if (event.key === 'Enter' && focusedRowIndex !== null) {
        setActiveRowIndex(focusedRowIndex);
        onRowClick?.(rows[focusedRowIndex]);
      }
    },
    [focusedRowIndex, rows, onRowClick]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const columnSizeVars = useMemo(() => {
    const headers = table.getFlatHeaders();
    const colSizes: { [key: string]: number } = {};
    headers.forEach(header => {
      colSizes[`--header-${header.id}-size`] = header.getSize();
      colSizes[`--col-${header.column.id}-size`] = header.column.getSize();
    });
    return colSizes;
  }, [table.getState().columnSizing]);

  const gridTemplateColumns = table
    .getFlatHeaders()
    .map(header => `minmax(0, var(--header-${header.id}-size) * 1px)`)
    .join(' ');

  return (
    <div
      style={{
        height: '500px',
        width: '500px',
        overflow: 'auto',
        position: 'relative'
      }}
    >
      <div
        style={{
          ...columnSizeVars,
          width: table.getTotalSize(),
          gridTemplateColumns
        }}
      >
        <ColumnColorPickerPanel
          columns={table.getAllColumns()}
          onChangeColor={handleColorChange}
        />
        <table
          style={{
            borderCollapse: 'collapse',
            tableLayout: 'fixed',
            width: '100%',
            fontFamily: 'var(--epods--font-base)',
            fontSize: 'var(--epods--font-size-p)',
            fontWeight: 100,
            lineHeight: 'var(--epods--line-height-p)',
            display: 'grid'
          }}
        >
          <thead
            style={{
              borderBottom: '1px solid var(--epods--color-border-light)',
              display: 'grid',
              position: 'sticky',
              top: 0,
              zIndex: 1
            }}
          >
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id} style={{ display: 'flex', width: '100%' }}>
                {headerGroup.headers.map(header => (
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
                      display: 'flex'
                    }}
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        onClick={header.column.getToggleSortingHandler()}
                        style={{
                          userSelect: header.column.getCanSort()
                            ? 'none'
                            : 'unset',
                          cursor: header.column.getCanSort() ? 'pointer' : 'none',
                          height: 'fit-content',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden'
                        }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </div>
                    )}
                    <div
                      onDoubleClick={() => header.column.resetSize()}
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`resizer ${
                        header.column.getIsResizing() ? 'isResizing' : ''
                      }`}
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
                          : 'var(--epods--color-border-light)'
                      }}
                    />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(rowItem => {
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
                      : ''
                  }}
                  tabIndex={0}
                  onFocus={() => setFocusedRowIndex(rowItem.index)}
                  onMouseEnter={() => setFocusedRowIndex(rowItem.index)}
                >
                  {row.getVisibleCells().map(cell => {
                    return (
                      <td
                        key={cell.id}
                        style={{
                          borderBottom:
                            !isActive && !isFocussed
                              ? '1px solid var(--epods--color-border-light)'
                              : 'none',
                          padding: 'var(--epods--space-inset-xs)',
                          position: 'relative',
                          width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
                          backgroundColor:
                            columnColors[cell.column.id] || 'inherit',
                          color: columnColors[cell.column.id]
                            ? getContrastingTextColor(columnColors[cell.column.id])
                            : 'inherit'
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

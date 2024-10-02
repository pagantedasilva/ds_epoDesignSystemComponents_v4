import React, { useEffect, useRef, useCallback, useMemo, useState } from 'react';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  Row,
  SortingState,
  getSortedRowModel,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import throttle from 'lodash/throttle';
import SettingsPanel from './SettingsPanel';
import { MIcon } from '../../../Icon';
import Truncated from './TruncatedText';
import ColumnColorPickerPanel from './ColumnColorPickerPanel';
import RowColorPickerPanel from './RowColorPickerPanel';
import { DropdownButton } from '../../../Dropdown-button';

type GenericTableProps<T> = {
  columns: ColumnDef<T, any>[];
  items: T[];
  loadMoreItems: () => void;
  hasMore: boolean;
  isCondensed: boolean;
  height?: string;
  itemHeight?: number;
  onRowClick?: (row: Row<T>) => void;
  defaultVisibleColumns?: string[];
};

const taskTypeToDefaultColor = {
  'First action': '#CCFFCC',
  'First action after Remittal': '#CCFFFF',
  'Further Action': '#FFCCCC',
  IPER: '#CCFFCC',
  'Intention to Grant': '#CCFFFF',
  'Interlocutory revision': '#CCFFFF',
  'ORAL - Decide on applicant’s request concerning oral proceedings': '#CCFFFF',
  'Opposition Communication': '#FFFF99',
  'Opposition Interlocutory Decision': '#FFFF99',
  'Opposition Minutes of Oral Proceedings': '#FFFF99',
  'Opposition Rejection of the Opposition': '#FFFF99',
  'Opposition Revocation of the Patent': '#FFFF99',
  'Opposition Summons for Oral Proceedings': '#FFFF99',
  'Refusal - 1st Examiner': '#CCFFFF',
  Search: '#CCFFFF',
  'Search after NU': '#CCFFFF',
  'Search or A2': '#CCFFCC',
  'Summons for OP - 1st Examiner': '#CCFFFF',
  'Further action': '#FFCCCC',
  'Oral proceedings': '#CCFFFF',
};

const getContrastingTextColor = (bgColor: string) => {
  const hex = bgColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const contrast = r * 0.299 + g * 0.587 + b * 0.114 > 186 ? '#000000' : '#ffffff';

  return contrast;
};

const monthsBetweenDates = (date1: Date, date2: Date) => {
  const yearDiff = date2.getFullYear() - date1.getFullYear();
  const monthDiff = date2.getMonth() - date1.getMonth();
  const dayDiff = date2.getDate() - date1.getDate();

  let months = yearDiff * 12 + monthDiff;
  if (dayDiff < 0) {
    months--;
  }

  return months;
};

const renderCellWithConditionalStyling = (columnId: string, cellContext: any) => {
  if (columnId === 'target' && cellContext.row.original?.dossier.limitDate) {
    const leadLimitDate = new Date(cellContext.row.original.dossier.limitDate);
    const currentDate = new Date();
    const monthsDiff = monthsBetweenDates(currentDate, leadLimitDate);

    let bgColor: string = '';
    if (monthsDiff >= 2) {
      bgColor = 'green';
    } else if (monthsDiff >= 0 && monthsDiff < 2) {
      bgColor = 'orange';
    } else if (monthsDiff < 0) {
      bgColor = 'red';
    }

    return { monthsDiff, bgColor };
  }

  return { monthsDiff: undefined, bgColor: '' };
};

export function GenericTable<T>({
  columns,
  items,
  loadMoreItems,
  hasMore,
  height = '100%',
  itemHeight = 35,
  isCondensed = false,
  onRowClick,
  defaultVisibleColumns = [],
}: GenericTableProps<T>) {
  const parentRef = useRef<HTMLDivElement>(null);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnOrder, setColumnOrder] = useState<string[]>(columns.map((col) => col.id || ''));
  const [focusedRowIndex, setFocusedRowIndex] = useState<number | null>(null);
  const [activeRowIndex, setActiveRowIndex] = useState<number | null>(0);
  const [columnColors, setColumnColors] = useState<{ [key: string]: string }>({});
  const [rowColors, setRowColors] = useState<{ [key: string]: string }>(taskTypeToDefaultColor);

  const initialHiddenColumns = useMemo(() => {
    return columns.map((col: any) => col.accessorKey || '').filter((colId) => !defaultVisibleColumns.includes(colId));
  }, [columns, defaultVisibleColumns]);

  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);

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

  const handleColorChange = (columnId: string, color: string) => {
    setColumnColors((prevColors) => ({
      ...prevColors,
      [columnId]: color,
    }));
  };

  const handleRowColorChange = (taskType: string, color: string) => {
    setRowColors((prevColors) => ({
      ...prevColors,
      [taskType]: color,
    }));
  };

  const table = useReactTable<T>({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    enableMultiSort: false,
    isMultiSortEvent: () => true,
    columnResizeMode: 'onChange',
    defaultColumn: {
      size: 150,
      minSize: 50,
      maxSize: 250,
    },
    state: {
      sorting,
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

  const handleScroll = useCallback(
    throttle(() => {
      const element = parentRef.current;
      if (element && element.scrollHeight - element.scrollTop <= element.clientHeight + itemHeight && hasMore) {
        loadMoreItems();
      }
    }, 150),
    [hasMore, loadMoreItems, itemHeight]
  );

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

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  useEffect(() => {
    const scrollElement = parentRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (scrollElement) {
        scrollElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, [handleScroll]);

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
    <div ref={parentRef} style={{ height, overflow: 'auto', position: 'relative' }}>
      <div
        style={{
          ...columnSizeVars,
          width: table.getTotalSize(),
          gridTemplateColumns,
        }}
      >
        <table className="table"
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
                        <Truncated truncate>
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </Truncated>
                        {header.id === 'select' && (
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

                                <ColumnColorPickerPanel
                                  columns={table.getAllColumns()}
                                  onChangeColor={handleColorChange}
                                />

                                <RowColorPickerPanel
                                  onChangeColor={handleRowColorChange}
                                  taskKeys={Object.keys(taskTypeToDefaultColor)}
                                  rowColors={rowColors}
                                />
                              </div>
                            }
                          />
                        )}
                        {header.column.getCanSort() && (
                          <MIcon
                            translate={undefined}
                            style={{
                              fontSize: '22px',
                              position: 'absolute',
                              top: '18px',
                              left: '45%',
                              transform: 'translateX(-45%)',
                            }}
                            icon={
                              header.column.getIsSorted()
                                ? header.column.getIsSorted() === 'desc'
                                  ? 'arrow_drop_down'
                                  : 'arrow_drop_up'
                                : ''
                            }
                          />
                        )}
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
          <tbody
            style={{
              display: 'grid',
              height: `${rowVirtualizer.getTotalSize()}px`,
              position: 'relative',
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index] as Row<T>;
              const isFocussed = virtualRow.index === focusedRowIndex;
              const isActive = virtualRow.index === activeRowIndex;

              const taskTitleType = row.original['taskName'];
              const rowColor = rowColors[taskTitleType] || '#ffffff';

              return (
                <tr
                  data-index={virtualRow.index}
                  ref={(node) => rowVirtualizer.measureElement(node)}
                  key={row.id}
                  onClick={() => {
                    setActiveRowIndex(virtualRow.index);
                    onRowClick?.(row);
                  }}
                  style={{
                    display: 'flex',
                    position: 'absolute',
                    transform: `translateY(${virtualRow.start}px)`,
                    width: '100%',
                    backgroundColor: isActive
                      ? 'var(--epods--color-bg-active)'
                      : isFocussed
                        ? 'var(--epods--color-bg-hover)'
                        : rowColor,
                    color: getContrastingTextColor(rowColor),
                  }}
                  tabIndex={0}
                  onFocus={() => setFocusedRowIndex(virtualRow.index)}
                  onMouseEnter={() => setFocusedRowIndex(virtualRow.index)}
                >
                  {row.getVisibleCells().map((cell) => {
                    const { monthsDiff, bgColor } = renderCellWithConditionalStyling(cell.column.id, cell.getContext());

                    return (
                      <td
                        key={cell.id}
                        style={{
                          borderBottom:
                            !isActive && !isFocussed ? '1px solid var(--epods--color-border-light)' : 'none',
                          padding: isCondensed ? 'var(--epods--space-inset-xs)' : 'var(--epods--space-inset-xxs)',
                          position: 'relative',
                          width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
                          display: 'inline',
                          backgroundColor: bgColor || columnColors[cell.column.id] || 'inherit',
                          color: columnColors[cell.column.id]
                            ? getContrastingTextColor(columnColors[cell.column.id])
                            : 'inherit',
                        }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        <span
                          className="mr-xs d-block text-right text-bold"
                          style={{
                            color: getContrastingTextColor(bgColor),
                          }}
                        >
                          {monthsDiff}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            {table.getFooterGroups().map((footerGroup) => (
              <tr key={footerGroup.id} style={{ display: 'flex', width: '100%' }}>
                {footerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{
                      width: `calc(var(--header-${header.id}-size) * 1px)`,
                      display: 'flex',
                    }}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.footer, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </tfoot>
        </table>
      </div>
    </div>
  );
}

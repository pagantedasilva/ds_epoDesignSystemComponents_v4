import React, { useEffect, useCallback, useState, useMemo } from 'react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  createColumnHelper,
  SortingState,
  getSortedRowModel,
} from '@tanstack/react-table';
import { MIcon } from '../../Icon';
import { Truncated } from '../../Typography';
import { ColumnSizes, DossierRow } from './Components/types';
import { dossierData } from './MockData';
import { useStyletron } from 'styletron-react';

export default {
  title: 'Experimental/Tanstack/ResizableSortableTable',
  component: ResizableSortableTable,
  id: 'experimental-tanstack-resizable-cols',
  parameters: {
    poc: true,
    docs: {
      description: {
        component: 'Table with resizable columns, sorting, and columnHelper implementation',
      },
    },
  },
};

const columnHelper = createColumnHelper<DossierRow>();

const SELECT_W = 44; // checkbox column width
const thStyles = {
  fontFamily: 'var(--epods--font-secondary-semibold)',
  fontSize: 'var(--epods--font-size-h6)',
  lineHeight: 'var(--epods--line-height-h6)',
  fontWeight: 'var(--epods--text-semibold-font-weight)',
  margin: 0,
};
export function ResizableSortableTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [focusedRowIndex, setFocusedRowIndex] = useState<number | null>(null);
  const [activeRowIndex, setActiveRowIndex] = useState<number | null>(null);
  const [css]: any = useStyletron();
  const columns = useMemo(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            aria-label="Select all rows"
            checked={table.getIsAllRowsSelected()}
            ref={(el) => {
              if (!el) return;
              el.indeterminate = table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected();
            }}
            onChange={table.getToggleAllRowsSelectedHandler()}
            className={css({ cursor: 'pointer' })}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            aria-label={`Select row ${row.index + 1}`}
            checked={row.getIsSelected()}
            ref={(el) => {
              if (!el) return;
              el.indeterminate = row.getIsSomeSelected();
            }}
            onChange={row.getToggleSelectedHandler()}
            onClick={(e) => e.stopPropagation()} // don't toggle active row
            className={css({ cursor: 'pointer' })}
          />
        ),
        size: SELECT_W,
        minSize: SELECT_W,
        maxSize: SELECT_W,
        enableResizing: false,
        enableSorting: false,
      },
      // Date
      columnHelper.accessor('date', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Date
            </Truncated>
          </div>
        ),
        size: ColumnSizes.DATE_COL_SIZE,
        minSize: ColumnSizes.DATE_COL_SIZE,
        maxSize: ColumnSizes.DATE_COL_SIZE,
        enableResizing: false,
        enableSorting: true,
        sortingFn: 'datetime',
        cell: (info) => {
          const d = new Date(info.getValue());
          const dd = String(d.getDate()).padStart(2, '0');
          const mm = String(d.getMonth() + 1).padStart(2, '0');
          const yyyy = d.getFullYear();
          return `${dd}.${mm}.${yyyy}`;
        },
      }),

      // Code
      columnHelper.accessor('code', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Code
            </Truncated>
          </div>
        ),
        size: ColumnSizes.CODE_COL_SIZE,
        minSize: ColumnSizes.CODE_COL_MIN_SIZE,
        maxSize: ColumnSizes.CODE_COL_MAX_SIZE,
        enableResizing: true,
        enableSorting: true,
        sortingFn: 'alphanumeric',
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),

      // Title
      columnHelper.accessor('title', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles}>
              Title
            </Truncated>
          </div>
        ),
        size: ColumnSizes.TITLE_COL_SIZE,
        minSize: ColumnSizes.TITLE_COL_MIN_SIZE,
        maxSize: ColumnSizes.TITLE_COL_MAX_SIZE,
        enableResizing: true,
        enableSorting: false,
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),

      // Pages
      columnHelper.accessor('pages', {
        header: () => (
          <div>
            <Truncated letterBreak style={thStyles} styles="H6">
              Pages
            </Truncated>
          </div>
        ),
        size: ColumnSizes.PAGES_COL_SIZE,
        minSize: ColumnSizes.PAGES_COL_MIN_SIZE,
        maxSize: ColumnSizes.PAGES_COL_MAX_SIZE,
        enableResizing: true,
        enableSorting: true,
        sortingFn: 'basic',
        cell: (info) => <div style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{info.getValue()}</div>,
      }),

      // Publication
      columnHelper.accessor('publication', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Publication
            </Truncated>
          </div>
        ),
        size: ColumnSizes.PUBLICATION_COL_SIZE,
        minSize: ColumnSizes.PUBLICATION_COL_SIZE,
        maxSize: ColumnSizes.PUBLICATION_COL_SIZE,
        enableResizing: false,
        enableSorting: false,
        cell: (info) => <Truncated truncate>{info.getValue() ?? ''}</Truncated>,
      }),

      // Public
      columnHelper.accessor('public', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Public
            </Truncated>
          </div>
        ),
        size: ColumnSizes.PUBLIC_COL_SIZE,
        minSize: ColumnSizes.PUBLIC_COL_SIZE,
        maxSize: ColumnSizes.PUBLIC_COL_SIZE,
        enableResizing: false,
        enableSorting: false,
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),

      // Comments
      columnHelper.accessor('comments', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Comments
            </Truncated>
          </div>
        ),
        size: ColumnSizes.COMMENTS_COL_SIZE,
        minSize: ColumnSizes.COMMENTS_COL_MIN_SIZE,
        maxSize: ColumnSizes.COMMENTS_COL_MAX_SIZE,
        enableResizing: true,
        enableSorting: false,
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),

      // MimeType
      columnHelper.accessor('mimeType', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              MimeType
            </Truncated>
          </div>
        ),
        size: ColumnSizes.MIMETYPE_COL_SIZE,
        minSize: ColumnSizes.MIMETYPE_COL_MIN_SIZE,
        maxSize: ColumnSizes.MIMETYPE_COL_MAX_SIZE,
        enableResizing: true,
        enableSorting: false,
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),

      // Handled By
      columnHelper.accessor('handledBy', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Handled By
            </Truncated>
          </div>
        ),
        size: ColumnSizes.HANDLED_BY_COL_SIZE,
        minSize: ColumnSizes.HANDLED_BY_COL_SIZE,
        maxSize: ColumnSizes.HANDLED_BY_COL_SIZE,
        enableResizing: false,
        enableSorting: false,
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),

      // Source
      columnHelper.accessor('source', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Source
            </Truncated>
          </div>
        ),
        size: ColumnSizes.SOURCE_COL_SIZE,
        minSize: ColumnSizes.SOURCE_COL_MIN_SIZE,
        maxSize: ColumnSizes.SOURCE_COL_MAX_SIZE,
        enableResizing: true,
        enableSorting: false,
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),

      // Procedure
      columnHelper.accessor('procedure', {
        header: () => (
          <div>
            <Truncated truncate style={thStyles} styles="H6">
              Procedure
            </Truncated>
          </div>
        ),
        size: ColumnSizes.PROCEDURE_COL_SIZE,
        minSize: ColumnSizes.PROCEDURE_COL_MIN_SIZE,
        maxSize: ColumnSizes.PROCEDURE_COL_MAX_SIZE,
        enableResizing: true,
        enableSorting: true,
        sortingFn: 'alphanumeric',
        cell: (info) => <Truncated truncate>{info.getValue()}</Truncated>,
      }),
    ],
    []
  );

  const table = useReactTable({
    data: dossierData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    columnResizeMode: 'onChange',
    state: { sorting },
    defaultColumn: { minSize: 50, maxSize: 500 },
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
      }
    },
    [focusedRowIndex, rows]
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
    headers.forEach((header) => {
      colSizes[`--header-${header.id}-size`] = header.getSize();
      colSizes[`--col-${header.column.id}-size`] = header.column.getSize();
    });
    return colSizes;
  }, [table.getState().columnSizing]);

  return (
    <div
      className={css({
        maxWidth: '1500px',
      })}
    >
      <div
        className={css({
          height: '600px',
          width: '100%',
          overflow: 'auto',
          border: '1px solid var(--epods--color-border-light)',
        })}
      >
        <div style={{ ...columnSizeVars, width: table.getTotalSize() }}>
          <table
            className={
              css({
                borderCollapse: 'collapse',
                tableLayout: 'fixed',
                width: '100%',
                fontFamily: 'var(--epods--font-base)',
                fontSize: 'var(--epods--font-size-c6)',
              }) + 'table'
            }
          >
            <thead
              className={css({
                position: 'sticky',
                top: 0,
                zIndex: 10,
                background: 'var(--epods--color-bg-heading)',
              })}
            >
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th
                      key={header.id}
                      className={css({
                        background: 'var(--epods--color-bg-heading)',
                        color: 'var(--epods--color-text-primary)',
                        padding: 'var(--epods--space-inset-s)',
                        textAlign: 'left',
                        width: `calc(var(--header-${header.id}-size) * 1px)`,
                        position: 'relative',
                        userSelect: 'none',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      })}
                    >
                      <div
                        className={css({
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          cursor: header.column.getCanSort() ? 'pointer' : 'default',
                          minWidth: 0,
                        })}
                        onClick={header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined}
                      >
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}

                        {header.column.getCanSort() && (
                          <MIcon
                            className={css({
                              fontSize: 'var(--epods--icon-small)',
                              width: 'var(--epods--icon-small)',
                              height: 'var(--epods--icon-small)',
                              opacity: header.column.getIsSorted() ? 1 : 0.3,
                              transition: 'opacity 0.2s',
                            })}
                            icon={
                              header.column.getIsSorted() === 'desc'
                                ? 'arrow_drop_down'
                                : header.column.getIsSorted() === 'asc'
                                  ? 'arrow_drop_up'
                                  : 'sorting_none'
                            }
                          />
                        )}
                      </div>

                      {header.column.getCanResize() && (
                        <div
                          onDoubleClick={() => header.column.resetSize()}
                          onMouseDown={header.getResizeHandler()}
                          onTouchStart={header.getResizeHandler()}
                          className={`${css({
                            width: '12px',
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            height: '100%',
                            zIndex: 10,
                            cursor: 'ew-resize',
                            display: 'flex',
                            justifyContent: 'center',
                            ':hover .resizer-handle': {
                              background: 'var(--epods--color-bluegrey-200) !important',
                            },
                            ':active .resizer-handle': {
                              background: 'var(--epods--color-blue-700) !important',
                            },
                            ':focus .resizer-handle': {
                              background: 'var(--epods--color-blue-700) !important',
                            },
                          })} ${header.column.getIsResizing() ? 'isResizing' : ''}`}
                        >
                          <div
                            className={css({
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              width: '100%',
                            })}
                          >
                            <div
                              className="resizer-handle"
                              style={{
                                transform: 'translateX(-50%)',
                                height: 'calc(100% - 8px)',
                                borderRadius: '4px',
                                width: '3px',
                                cursor: 'ew-resize',
                                background: 'var(--epods--color-bluegrey-100)',
                                zIndex: 1,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody>
              {table.getRowModel().rows.map((row, rowIndex) => {
                const isFocussed = rowIndex === focusedRowIndex;
                const isActive = rowIndex === activeRowIndex;

                return (
                  <tr
                    key={row.id}
                    onClick={() => setActiveRowIndex(rowIndex)}
                    className={css({
                      backgroundColor: isActive
                        ? 'var(--epods--color-bg-active)'
                        : isFocussed
                          ? 'var(--epods--color-bg-hover)'
                          : 'transparent',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s',
                    })}
                    tabIndex={0}
                    onFocus={() => setFocusedRowIndex(rowIndex)}
                    onMouseEnter={() => setFocusedRowIndex(rowIndex)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className={css({
                          borderBottom: '1px solid var(--epods--color-border-light)',
                          padding: 'var(--epods--space-inset-s)',
                          width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        })}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 rounded-xl p-m p-4">
        <div className="prose mt-3 max-w-none text-sm">
          <h4>How we size columns</h4>
          <ol>
            <li>
              <strong>Translate chars → px.</strong>
              <code>1ch ≈ 8.5px</code>. Final width = <code>chars * 8.5 + horizontal padding (≈14px) + extras</code>.
              Extras: sort affordance (~18px) and a little breathing room (1-2ch). Icon-only columns use the icon box
              (20-24px) + padding → ~4-48px total.
            </li>
            <li>
              <strong>Pick min / size / max.</strong> Fixed columns set all three equal and disable resizing. Flexible
              text columns get a conservative <em>min</em>, a typical <em>size</em>, and a reasonable <em>max</em>.
            </li>
          </ol>

          <h4>Table Header Styling</h4>
          <ul>
            <li>
              font-size: <code>--epods--font-size-h6</code>
            </li>
            <li>
              line-height: <code>--epods--line-height-h6</code>
            </li>
            <li>
              font-weight: <code>--epods--font-primary-semibold</code>
            </li>
            <li>
              padding: <code>--epods--space-inset-s</code>
            </li>
            <li>
              background: <code>--epods--color-bg-heading</code>
            </li>
            <li>
              color: <code>--epods--color-text-primary</code>
            </li>
          </ul>

          <h4>Sorting Icons</h4>
          <p>Sortable columns use the following Material Icons:</p>
          <ul>
            <li>
              unsorted: <code>sorting_none</code>
            </li>
            <li>
              ascending: <code>arrow_drop_up</code>
            </li>
            <li>
              descending: <code>arrow_drop_down</code>
            </li>
          </ul>
          <p>
            Icons use <code>--epods--icon-small</code> for fontSize, width, and height.
          </p>

          <h4 style={{ color: 'var(--epods--color-red-900)' }}>
            This enum is a proof of concept and created for demo purpose.
          </h4>
          <p>
            TanStack Table offers flexible column sizing - each column can declare size/minSize/maxSize and be adjusted
            programmatically (column.setSize / column.resetSize, columnResizeMode: 'onChange' | 'onEnd') when needed.
          </p>
          <pre>
            <code>{`
  enum ColumnSizes {
  DATE_COL_SIZE = 112,

  CODE_COL_MIN_SIZE = 120,
  CODE_COL_SIZE = 140,
  CODE_COL_MAX_SIZE = 180,

  TITLE_COL_MIN_SIZE = 220,
  TITLE_COL_SIZE = 420,
  TITLE_COL_MAX_SIZE = 640,

  PAGES_COL_MIN_SIZE = 50,
  PAGES_COL_SIZE = 88,
  PAGES_COL_MAX_SIZE = 96,

  PUBLICATION_COL_SIZE = 100, 
  PUBLIC_COL_SIZE = 84,

  COMMENTS_COL_MIN_SIZE = 140,
  COMMENTS_COL_SIZE = 260,
  COMMENTS_COL_MAX_SIZE = 420,

  MIMETYPE_COL_MIN_SIZE = 110,
  MIMETYPE_COL_SIZE = 168,
  MIMETYPE_COL_MAX_SIZE = 200,

  HANDLED_BY_COL_SIZE = 96,

  SOURCE_COL_MIN_SIZE = 140,
  SOURCE_COL_SIZE = 180,
  SOURCE_COL_MAX_SIZE = 260,

  PROCEDURE_COL_MIN_SIZE = 120,
  PROCEDURE_COL_SIZE = 160,
  PROCEDURE_COL_MAX_SIZE = 220,

  IO_INTERNAL_COL_SIZE = 40,

  A_PUB_COL_SIZE = 41,
  B_PUB_COL_SIZE = 41,

  A_PUB_DATE_COL_SIZE = 92,
  WIPO_COL_SIZE = 41,
  WIPO_DATE_COL_SIZE = 92,
  LOGPKG_COL_SIZE = 50,

  PKG_SEQ_NR_COL_MIN_SIZE = 89,
  PKG_SEQ_NR_COL_SIZE = 106,
  PKG_SEQ_NR_COL_MAX_SIZE = 123,

  PACKAGE_ID_COL_MIN_SIZE = 118,
  PACKAGE_ID_COL_SIZE = 169,
  PACKAGE_ID_COL_MAX_SIZE = 253
}`}</code>
          </pre>

          <h4>Usage</h4>
          <pre>
            <code>{`columnHelper.accessor('code', {
  header: 'Code',
  enableSorting: true,
  enableResizing: true,
  size: ColumnSizes.CODE_COL_SIZE,
  minSize: ColumnSizes.CODE_COL_MIN_SIZE,
  maxSize: ColumnSizes.CODE_COL_MAX_SIZE,
  });`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

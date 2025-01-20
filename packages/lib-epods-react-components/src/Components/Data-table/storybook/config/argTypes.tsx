export const argTypes = {
  header: {
    description: 'Show custom header content of the table.',
    table: {
      category: 'Example properties',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  footer: {
    type: 'boolean',
    description: 'Show custom footer content of the table.',
    table: {
      category: 'Example properties',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  filter: {
    description: 'Defines if columns can be filtered.',
    table: {
      category: 'Example properties',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  sortable: {
    description: 'Defines if columns are sortable.',
    table: {
      category: 'Example properties',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  reordenable: { table: { disable: true, category: 'Column properties' }, type: 'boolean' },
  selectable: { table: { disable: true, category: 'Column properties' }, type: 'boolean' },
  size: {
    description: 'Define to set alternative sizes. Valid values: "mini", "compact", "default" and "large".',
    table: {
      category: 'Experimental (non-validated)',
      type: {
        summary: ['mini', 'compact', 'default', 'large'],
      },
    },
    control: { type: 'select', options: ['mini', 'compact', 'default', 'large'], defaultValue: 'default' },
  },
  stripedRows: {
    description: 'Whether to displays rows with alternating colors.',
    table: {
      category: 'Experimental (non-validated)',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
    type: 'boolean',
  },
  showGridlines: {
    description: 'Whether to show grid lines between cells.',
    table: {
      category: 'Experimental (non-validated)',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
    type: 'boolean',
  },
  loading: {
    description: 'Displays a loading graphic to indicate data load is in progress',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },

  loadingIcon: {
    description: 'The icon that is displayed while indicating data load is in progress',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  headerColumnGroup: {
    description: 'ColumnGroup component for the header',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'ReactNode',
      },
    },
    control: {
      type: 'object',
    },
  },

  footerColumnGroup: {
    description: 'ColumnGroup component for the footer',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'ReactNode',
      },
    },
    control: {
      type: 'object',
    },
  },

  frozenHeaderColumnGroup: {
    description: 'ColumnGroup component for the header of frozen columns',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'ReactNode',
      },
    },
    control: {
      type: 'object',
    },
  },

  frozenFooterColumnGroup: {
    description: 'ColumnGroup component for the footer of frozen columns',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'ReactNode',
      },
    },
    control: {
      type: 'object',
    },
  },
  sortingIconHide: {
    description: 'Defines the header sorting icons hiding mode',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
  },
  value: {
    description: 'Array of objects to display',
    table: {
      category: 'Control',
      type: {
        summary: 'TreeNode[]',
      },
    },
    control: {
      type: 'object',
    },
  },

  lazy: {
    description: 'Defines if data is loaded and interacted with in a lazy manner',
    table: {
      category: 'Control',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },

  sortField: {
    description: 'Name of the field to sort data by default',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  sortOrder: {
    description: 'Order to sort the data by default',
    table: {
      category: 'Control',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },

  multiSortMeta: {
    description: 'Array of SortMeta objects that sorts the data (by default) in multiple modes',
    table: {
      category: 'Control',
      type: {
        summary: 'SortMeta[]',
      },
    },
  },

  sortMode: {
    description: 'Defines whether sorting works on a single column or on multiple columns',
    table: {
      category: 'Control',
      type: {
        summary: ['single', 'multiple'],
      },
    },
    control: {
      type: 'select',
      options: ['single', 'multiple'],
      defaultValue: 'single',
    },
  },

  defaultSortOrder: {
    description: 'Default sort order of an unsorted column',
    table: {
      category: 'Control',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },

  paginator: {
    description: 'If true, pagination is enabled',
    table: {
      category: 'Pagination',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },

  paginatorPosition: {
    description: 'Position of the paginator options are "top", "bottom" or "both"',
    table: {
      category: 'Pagination',
      type: {
        summary: ['top', 'bottom', 'both'],
      },
    },
    control: {
      type: 'select',
      options: ['top', 'bottom', 'both'],
      defaultValue: 'bottom',
    },
  },

  alwaysShowPaginator: {
    description: 'Defines whether the paginator should be shown, including when there is only one page',
    table: {
      category: 'Pagination',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  paginatorTemplate: {
    description: 'Template of the paginator',
    table: { category: 'Pagination' },
    control: {
      type: 'select',
      options: [
        'Label',
        'LabelBorder',
        'GoTo',
        'GoToBorder',
        'GoToLabel',
        'GoToLabelBorder',
        'ButtonsItemsGoToCorporate',
        'ButtonsItemsGoTo',
        'ButtonsItemsGoToBorder',
        'ItemsLabel',
        'ItemsLabelBorder',
        'Toolbar',
      ],
      defaultValue: 'Toolbar',
    },
  },
  paginatorLeft: {
    description: 'Content for the left side of the paginator',
    table: {
      category: 'Pagination',
      type: {
        summary: 'Element',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  paginatorRight: {
    description: 'Content for the right side of the paginator',
    table: {
      category: 'Pagination',
      type: {
        summary: 'Element',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  pageLinkSize: {
    description: 'Number of page links to display in the paginator',
    table: {
      category: 'Pagination',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },

  rowsPerPageOptions: {
    description: 'Array of integer values to display inside of the rows, per page dropdown',
    table: {
      category: 'Pagination',
      type: {
        summary: '[]',
      },
    },
    control: {
      type: 'object',
    },
  },

  currentPageReportTemplate: {
    description:
      'Template of the current page report element. Available placeholders are {currentPage},{totalPages},{rows},{first},{last} and {totalRecords}.',
    table: {
      category: 'Pagination',
      type: {
        summary: 'String',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  first: {
    description: 'Index of the first row to be displayed',
    table: {
      category: 'Pagination',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },

  rows: {
    description: 'Number of the rows to display per page',
    table: {
      category: 'Pagination',
      type: {
        summary: 'number',
      },
    },
    defaultValue: 5,
    control: {
      type: 'number',
    },
  },

  totalRecords: {
    description: 'The number of total records. When not defined, defaults to the length of value.',
    table: {
      category: 'Pagination',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },

  removableSort: {
    description: 'When enabled, columns can have an unsorted state',
    table: {
      category: 'Pagination',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },

  onAllRowsSelect: {
    description: 'Callback to invoke when all rows are selected using the header checkbox',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onPage: {
    description: 'Callback to invoke pagination',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onSort: {
    description: 'Callback to invoke sort',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onFilter: {
    description: 'Callback to invoke filtering',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onRowClick: {
    description: 'Callback to invoke when a row is clicked',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onSelectionChange: {
    description: 'Callback to invoke when selection changes',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onContextMenuSelectionChange: {
    description: 'Callback to invoke when selection changes with a context menu',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onColumnResizeEnd: {
    description: 'Callback to invoke when a column is resized',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onColReorder: {
    description: 'Callback to invoke when a column is reordered',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  onContextMenu: {
    description: 'Callback to invoke when a context menu is clicked',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
    control: {
      type: 'any',
    },
  },

  id: {
    description: 'Unique identifier of the element',
    table: {
      category: 'HTML attributes',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  style: {
    description: 'Inline style of the component',
    table: {
      category: 'HTML attributes',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  className: {
    description: 'Style class of the component',
    table: {
      category: 'HTML attributes',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  tableStyle: {
    description: 'Inline style of the table element',
    table: {
      category: 'HTML attributes',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  tableClassName: {
    description: 'Style class of the table element',
    table: {
      category: 'HTML attributes',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  tabIndex: {
    description: 'Index of the element in tabbing order',
    table: {
      category: 'HTML attributes',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },

  rowClassName: {
    description:
      'Function that takes the row data and returns an object in "{\'styleclass\' : condition}", a format to define a classname for a particular now	',
    table: {
      category: 'HTML attributes',
      type: {
        summary: '() => void',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  emptyMessage: {
    description: 'Text to display when there is no data',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  resizableColumns: {
    description: 'When enabled, columns can be resized using drag and drop',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  columnResizeMode: {
    description:
      'Defines whether the overall table width should change on column resize. Valid values include "fit" and "expand".',
    table: {
      category: 'Theme and layout',
      type: {
        summary: ['fit', 'expand'],
      },
    },
    defaultValue: 'fit',
    control: {
      type: 'text',
    },
  },
  reorderableColumns: {
    description: 'When enabled, columns can be reordered using drag and drop',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  rowHover: {
    description: 'When enabled, the background of rows change on hover',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  selectionMode: {
    description: 'Defines the selection mode. Valid values include "single" and "multiple".',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },

  selection: {
    description: 'Selected row in single mode or an array of values in multiple mode',
    table: {
      category: 'Control',
      type: {
        summary: 'any',
      },
    },
    control: {
      type: 'object',
    },
  },
  contextMenuSelection: {
    description: 'Selected row in single mode or an array of values in multiple mode',
    table: {
      category: 'Control',
      type: {
        summary: 'any',
      },
    },
    control: {
      type: 'object',
    },
  },
  compareSelectionBy: {
    description:
      'Algorithm to define whether a row is selected. Valid values include "equals" (compares by reference) and "deepEquals" (compares all fields).',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  dataKey: {
    description: 'Property to uniquely identify a record in the data',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  metaKeySelection: {
    description:
      'Defines whether metaKey is required or not for the selection. When true, metaKey needs to be pressed to select or unselect an item. When false, the selection of each item can be toggled individually. On touch enabled devices, metaKeySelection is turned off automatically.',
    table: {
      category: 'Control',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  rowExpansionTemplate: {
    description: 'Function that receives the row data as the parameter and returns the expanded row content',
    table: {
      category: 'Control',
      type: {
        summary: 'JSX.Element | undefined',
      },
    },
  },
  expandedRows: {
    description: 'A collection of rows or a map object row data keys that are expanded',
    table: {
      category: 'Control',
      type: {
        summary: 'any[]',
      },
    },
    control: {
      type: 'object',
    },
  },
  filters: {
    description: 'An array of FilterMetadata objects that provides external filters',
    table: {
      category: 'Control',
      type: {
        summary: 'object',
      },
    },
    control: {
      type: 'object',
    },
  },
  globalFilter: {
    description: 'Value of the global filter to use in filtering',
    table: {
      category: 'Control',
      type: {
        summary: 'any',
      },
    },
  },
  filterLocale: {
    description: "Locale to use in filtering. The default locale is the host environment's current locale.",
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  scrollable: {
    description: 'When specified, enables horizontal and/or vertical scrolling',
    table: {
      category: 'Control',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  scrollHeight: {
    description: 'Height of the scroll viewport',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  virtualScrollDelay: {
    description: 'Delay in virtual scroll before doing a call to lazy load',
    table: {
      category: 'Control',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },
  virtualRowHeight: {
    description: 'Height of a row used in the calculations of virtual scrolling',
    table: {
      category: 'Control',
      type: {
        summary: 'number',
      },
    },
    control: {
      type: 'number',
    },
  },
  frozenWidth: {
    description: 'Width of the frozen part in a scrollable DataTable',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  frozenValue: {
    description: 'Items of the frozen part in a scrollable DataTable',
    table: {
      category: 'Control',
      type: {
        summary: 'any[]',
      },
    },
    control: {
      type: 'object',
    },
  },
  csvSeparator: {
    description: 'Character to use as the CSV separator',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  exportFilename: {
    description: 'Name of the exported file',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  rowGroupMode: {
    description: 'Defines the row grouping mode. Valid values include "subheader" and "rowgroup".',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  rowGroupHeaderTemplate: {
    description: 'Function to provide the content of the row group header',
    table: {
      category: 'Control',
      type: {
        summary: 'React.ReactNode | undefined',
      },
    },
  },
  rowGroupFooterTemplate: {
    description: 'Function to provide the content of the row group footer',
    table: {
      category: 'Control',
      type: {
        summary: 'React.ReactNode | undefined',
      },
    },
  },
  stateKey: {
    description: 'Unique identifier of a stateful table to use in state storage',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  stateStorage: {
    description:
      'Defines where a stateful table keeps its state. Valid values include "session" (for sessionStorage), "local" (for localStorage) and "custom".',
    table: {
      category: 'Control',
      type: {
        summary: ['session', 'local', 'custom'],
      },
    },
    defaultValue: 'session',
    control: {
      type: 'text',
    },
  },
  editMode: {
    description: 'Defines editing mode. Options include "cell" and "row".',
    table: {
      category: 'Control',
      type: {
        summary: 'string',
      },
    },
    defaultValue: '',
    control: {
      type: 'text',
    },
  },
  exportFunction: {
    description: `A function to implement custom exporting that must return a string value.
            event.data: Field data.
            event.rows: Column field.`,
    table: {
      category: 'Control',
      type: {
        summary: 'any',
      },
    },
  },
  expandableRowGroups: {
    description: 'Makes row groups toggleable. By default the value is false.',
    table: {
      category: 'Control',
      type: {
        summary: 'boolean',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  showSelectionElement: {
    description:
      'Function that returns a boolean by passing the row data. Determines if the radio or checkbox should be displayed per row.',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { data: any }): boolean',
      },
    },
  },
  showReorderElement: {
    description:
      'Function that returns a boolean by passing the row data. Determinds if the row reorder element should be displayed per row.',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { data: any }): boolean',
      },
    },
  },
  onRowToggle: {
    description: 'Callback to invoke when a row is toggled or collapsed',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { data: any[] }): void',
      },
    },
  },
  onVirtualScroll: {
    description: 'Callback to invoke during virtual scrolling',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { first: number; rows: number }): void',
      },
    },
  },
  onRowDoubleClick: {
    description: 'Callback to invoke when a row is double clicked',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any; index: number }): void',
      },
    },
  },
  onRowSelect: {
    description: 'Callback to invoke when a row is selected',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any; type: string }): void',
      },
    },
  },
  onRowUnselect: {
    description: 'Callback to invoke when a row is unselected',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any; type: string }): void',
      },
    },
  },
  onRowExpand: {
    description: 'Callback to invoke when a row is expanded',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any; type: string }): void',
      },
    },
  },
  onRowCollapse: {
    description: 'Callback to invoke when a row is collapsed',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any; type: string }): void',
      },
    },
  },
  onRowReorder: {
    description: 'Callback to invoke when a row is reordered',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; value: any; dragIndex: number; dropIndex: number }): void',
      },
    },
  },
  onValueChange: {
    description: 'Callback to invoke after filtering and sorting to pass the rendered value',
    table: {
      category: 'Events',
      type: {
        summary: '(value: any[]): void',
      },
    },
  },
  rowEditorValidator: {
    description:
      'Callback to invoke (that validates the row is being edited) when the save icon is clicked on row editing mode',
    table: {
      category: 'Events',
      type: {
        summary: '(rowData: any): boolean',
      },
    },
  },
  onRowEditInit: {
    description: 'Callback to invoke when the editing icon is clicked on row editing mode',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any; type: string }): void',
      },
    },
  },
  onRowEditSave: {
    description: 'Callback to invoke when the save icon is clicked on row editing mode',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any }): void',
      },
    },
  },
  onRowEditCancel: {
    description: 'Callback to invoke when the cancel icon is clicked on row editing mode',
    table: {
      category: 'Events',
      type: {
        summary: '(e: { originalEvent: Event; data: any; index: number }): void',
      },
    },
  },
  customSaveState: {
    description: 'Function to implement the custom saveState with stateStorage="custom" state: the object to be stored',
    table: {
      category: 'Events',
      type: {
        summary: '(state: any): void',
      },
    },
  },
  customRestoreState: {
    description:
      'Function to implement the custom restoreState with stateStorage="custom". State object must be returned.',
    table: {
      category: 'Events',
      type: {
        summary: 'any',
      },
    },
  },
  onStateSave: {
    description: 'Callback to invoke when the table state is saved',
    table: {
      category: 'Events',
      type: {
        summary: '(state: any): void',
      },
    },
  },
  onStateRestore: {
    description: 'Callback to invoke when the table state is restored',
    table: {
      category: 'Events',
      type: {
        summary: '(state: any): void',
      },
    },
  },
  story: { table: { disable: true } },
  columns: { table: { disable: true } },
  hideColumns: { table: { disable: true } },
  justifyCenterHeader: { table: { disable: true } },
  forwardedRef: { table: { disable: true } },
  rootClassName: { table: { category: 'HTML attributes' } },
};

import React from 'react';

export const argTypes = {
  header: { table: { category: 'Variants (non-properties)' }, type: 'boolean' },
  footer: { table: { category: 'Variants (non-properties)' }, type: 'boolean' },
  filter: { table: { category: 'Variants (non-properties)' }, type: 'boolean' },
  filterAdvanced: { table: { category: 'Variants (non-properties)' }, type: 'boolean' },
  sortable: { table: { category: 'Variants (non-properties)' }, type: 'boolean' },
  reordenable: { table: { category: 'Column properties' }, type: 'boolean' },
  selectable: { table: { category: 'Column properties' }, type: 'boolean' },
  size: {
    table: { category: 'Experimental (non-validated)' },
    control: { type: 'select', options: ['small', 'normal', 'large'], defaultValue: 'default' },
  },
  stripedRows: { table: { category: 'Experimental (non-validated)' }, type: 'boolean' },
  showGridlines: { table: { category: 'Experimental (non-validated)' }, type: 'boolean' },
  verticalCellAligment: { table: { category: 'Experimental (non-validated)' } },

  paginator: {
    description: 'If true, pagination is enabled',
    table: { category: 'Pagination' },
    type: {
      summary: 'boolean',
    },
  },

  paginatorPosition: {
    description: 'Position of the paginator options are "top", "bottom" or "both"',
    table: { category: 'Pagination' },
    type: {
      summary: 'string',
    },
  },

  responsive: {
    description: 'Defines whether the columns should be stacked in smaller screens',
    table: { category: 'Theme and layout' },
    type: {
      summary: 'boolean',
    },
  },
  resizableColumns: {
    description: 'When enabled, columns can be resized using drag and drop',
    table: { category: 'Theme and layout' },
    type: {
      summary: 'boolean',
    },
  },

  reorderableColumns: {
    description: 'When enabled, columns can be reordered using drag and drop',
    table: { category: 'Theme and layout' },
    type: {
      summary: 'boolean',
    },
  },

  rowHover: {
    description: 'When enabled, the background of rows change on hover',
    table: { category: 'Theme and layout' },
    type: {
      summary: 'boolean',
    },
  },
  selectionMode: {
    description: 'Defines the selection mode. Valid values include "single" and "multiple".',
    table: { category: 'Control' },
    type: {
      summary: 'string',
    },
  },

  selection: {
    description: 'Selected row in single mode or an array of values in multiple mode',
    table: { category: 'Control' },
    type: {
      summary: 'any',
    },
  },
  contextMenuSelection: {
    description: 'Selected row in single mode or an array of values in multiple mode',
    table: { category: 'Control' },
    type: {
      summary: 'any',
    },
  },

  expandedRows: {
    description: 'A collection of rows or a map object row data keys that are expanded',
    table: { category: 'Control' },
    type: {
      summary: 'any[]',
    },
  },

  scrollable: {
    description: 'When specified, enables horizontal and/or vertical scrolling',
    table: { category: 'Control' },
    type: {
      summary: 'boolean',
    },
  },
  scrollHeight: {
    description: 'Height of the scroll viewport',
    table: { category: 'Control' },
    type: {
      summary: 'string',
    },
  },

  frozenWidth: {
    description: 'Width of the frozen part in a scrollable DataTable',
    table: { category: 'Control' },
    type: {
      summary: 'string',
    },
  },

  editMode: {
    description: 'Defines editing mode. Options include "cell" and "row".',
    table: { category: 'Control' },
    type: {
      summary: 'string',
    },
  },

  //-----------------------------------

  story: { table: { disable: true } },
  columns: { table: { disable: true } },
  hideColumns: { table: { disable: true } },
  justifyCenterHeader: { table: { disable: true } },
  forwardedRef: { table: { disable: true } },
  rootClassName: { table: { category: 'HTML attributes' } },
  //paginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: true },
  //alwaysShowPaginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: true },
  rowsPerPage: { table: { category: 'Pagination' }, type: 'number', defaultValue: 5 },
  paginatorTemplate: {
    table: { category: 'Pagination' },
    control: {
      type: 'select',
      options: ['Label', 'LabelBorder', 'GoTo', 'GoToBorder', 'GoToLabel', 'GoToLabelBorder'],
      defaultValue: 'Label',
    },
  },
};

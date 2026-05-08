/**
 * Figma Code Connect mapping for Table component
 *
 * Connected to: UI-kit-v4 Table component (Simple and Advanced variants)
 * Figma URLs:
 *   - Table/Simple: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=683-100180
 *   - Table/Advanced: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=683-99913
 *
 * | prop       | comment                                                                                                |
 * |------------|--------------------------------------------------------------------------------------------------------|
 * | Header     | Missing in Figma but is present in code.                                                               |
 * | Pagination | Unable to get specific pagination controls from Figma, so just mapping presence of pagination in footer.|
 *
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { DataTable } from './index';
import { Column } from 'primereact/column';
import { Paginator } from '../Paginator/index';

// Table/Simple variant - basic table with search, sorting, filtering
figma.connect(DataTable, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=683-100180', {
  imports: [
    "import { DataTable } from '@epo/epods-react-components/lib/Components/Data-table'",
    "import { Paginator } from '@epo/epods-react-components/lib/Components/Paginator'",
  ],
  props: {
    size: figma.enum('TableSize.size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
      large: 'large',
    }),
    hasPagination: figma.boolean('Footer.hasPagination'),
  },
  example: ({ size, hasPagination }) => {
    // Example data - not mappable from Figma
    const data = [
      { id: 1, column1: 'Value 1', column2: 'Value 2', column3: 'Value 3', column4: 'Value 4', column5: 'Value 5' },
      { id: 2, column1: 'Value 1', column2: 'Value 2', column3: 'Value 3', column4: 'Value 4', column5: 'Value 5' },
      { id: 3, column1: 'Value 1', column2: 'Value 2', column3: 'Value 3', column4: 'Value 4', column5: 'Value 5' },
    ];

    return (
      <DataTable
        value={data}
        size={size}
        footer={hasPagination ? <Paginator template="ItemsLabel" totalRecords={53} first={0} rows={10} /> : undefined}
      />
    );
  },
});

// Table/Advanced variant - shows bulk actions when rows are selected
// This is the same component as Simple, just with selection state that triggers bulk actions UI
figma.connect(DataTable, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=683-99913', {
  imports: [
    "import { DataTable } from '@epo/epods-react-components/lib/Components/Data-table'",
    "import { Paginator } from '@epo/epods-react-components/lib/Components/Paginator'",
  ],
  props: {
    size: figma.enum('TableSize.size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
      large: 'large',
    }),
    hasPagination: figma.boolean('Footer.hasPagination'),
  },
  example: ({ size, hasPagination }) => {
    // Example data
    const data = [
      { id: 1, column1: 'Value 1', column2: 'Value 2', column3: 'Value 3', column4: 'Value 4', column5: 'Value 5' },
      { id: 2, column1: 'Value 1', column2: 'Value 2', column3: 'Value 3', column4: 'Value 4', column5: 'Value 5' },
      { id: 3, column1: 'Value 1', column2: 'Value 2', column3: 'Value 3', column4: 'Value 4', column5: 'Value 5' },
    ];

    // Example with selection to demonstrate bulk actions (as shown in Advanced variant)
    const [selectedRows, setSelectedRows] = React.useState([data[0], data[1]]);

    return (
      <DataTable
        value={data}
        size={size}
        selectionMode="checkbox"
        selection={selectedRows}
        onSelectionChange={(e) => setSelectedRows(e.value)}
        dataKey="id"
        paginator
        rows={10}
        footer={hasPagination ? <Paginator template="ItemsLabel" totalRecords={53} first={20} rows={10} /> : undefined}
        globalFilterFields={['column1', 'column2', 'column3', 'column4', 'column5']}
      >
        <Column selectionMode="multiple" headerStyle={{ width: '3em' }} />
        <Column field="column1" header="Column title" sortable filter filterPlaceholder="Filter" />
        <Column field="column2" header="Column title" sortable filter filterPlaceholder="Filter" />
        <Column field="column3" header="Column title" sortable filter filterPlaceholder="Filter" />
        <Column field="column4" header="Column title" sortable filter filterPlaceholder="Filter" />
        <Column field="column5" header="Column title" sortable filter filterPlaceholder="Filter" />
      </DataTable>
    );
  },
});

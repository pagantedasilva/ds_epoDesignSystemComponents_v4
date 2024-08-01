import React from 'react';

import { GenericTable } from './Components/GenericTable';
import { columns, defaultVisibleColumns } from './Components/Columns';
import { snippets } from './MockData';

export default {
  title: 'Experimental/Tanstack/PwbTable',
  component: PwbTable,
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

export function PwbTable() {
  return (
    <GenericTable
      onRowClick={(event) => {
        console.log(event.original.id);
      }}
      defaultVisibleColumns={defaultVisibleColumns}
      columns={columns}
      items={snippets}
      loadMoreItems={() => {}}
      hasMore={false}
      isCondensed={false}
    />
  );
}

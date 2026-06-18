import React, { useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { leads } from './mockData/exampleData';
import { DemoTableTitleWithSearch, actionsColumnProps, tagTemplate } from './helpers';
import { MIcon } from '../../Icon';

export default {
  title: 'Information/DataTable/Reorder',
  component: DataTable,
};

export const DragAndDropDemo = () => {
  const [items, setItems] = useState(leads);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);

  const header = <DemoTableTitleWithSearch setGlobalFilter={setGlobalFilter} />;

  return (
    <DataTable
      value={items}
      header={header}
      globalFilter={globalFilter}
      emptyMessage="No records found"
      reorderableRows
      reorderableColumns
      onRowReorder={(e) => setItems(e.value as typeof leads)}
    >
      <Column
        rowReorder
        style={{ minWidth: '32px', width: '32px' }}
        reorderable={false}
        header={<span className="sr-only">Reorder</span>}
        rowReorderIcon={<MIcon icon="drag_indicator" className="p-datatable-reorderablerow-handle d-block" />}
      />
      <Column field="name" header="Name" sortable={true} />
      <Column field="country" header="Country" sortable={true} />
      <Column field="representative" header="Representative" sortable={true} />
      <Column field="date" header="Date" sortable={true} />
      <Column field="status" header="Status" body={tagTemplate} sortable={true} />
      <Column field="phone" header="Phone" style={{ minWidth: '128px' }} sortable={true} />
      <Column {...actionsColumnProps} columnKey="id" reorderable={false} />
    </DataTable>
  );
};

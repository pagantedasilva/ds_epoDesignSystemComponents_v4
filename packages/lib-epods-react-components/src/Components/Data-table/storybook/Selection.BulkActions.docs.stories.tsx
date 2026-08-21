import React, { useState } from 'react';
import { DataTable } from '..';
import { leads } from './mockData/exampleData';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Column } from '../../Column';
import { DemoTableTitleWithSearch, actionsColumnProps, checkboxColumnProps } from './helpers';
import { DataTableSelectionMultipleChangeEvent, DataTableValueArray } from 'primereact/datatable';

export default {
  title: 'Information/DataTable/Selection',
  component: DataTable,
};

export const BulkActions = () => {
  const items = leads;
  const [selectedRows, setSelectedRows] = useState<DataTableValueArray>([]);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);
  const selectionEmpty = selectedRows.length === 0;

  const isAllSelected = selectedRows.length === items.length && items.length > 0;
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < items.length;

  const displaySelection = (data: DataTableValueArray) => {
    if (!data || data.length === 0) {
      return <div style={{ textAlign: 'left' }}>No Selection</div>;
    } else if (Array.isArray(data)) {
      return (
        <div style={{ textAlign: 'left' }}>
          {data.length + (data.length === 1 ? ' row selected' : ' rows selected')}
        </div>
      );
    }
  };

  const header = (
    <>
      <DemoTableTitleWithSearch setGlobalFilter={setGlobalFilter} />
      <div className="border-top border-ds-light d-flex pt-m mx-n-l px-l align-items-center">
        {displaySelection(selectedRows)}
        <Button iconBefore="open_in_browser" theme="tertiary" className="mx-s" disabled={selectionEmpty}>
          Open in browser
        </Button>
        <Button iconBefore="get_app" theme="tertiary" className="mr-s" disabled={selectionEmpty}>
          Download
        </Button>
        <Button iconBefore="print" theme="tertiary" className="mr-s" disabled={selectionEmpty}>
          Print
        </Button>
        <Button iconBefore="share" theme="tertiary" disabled={selectionEmpty}>
          Share
        </Button>
      </div>
    </>
  );

  const tagTemplate = (rowData: (typeof leads)[number]) => {
    return (
      <Tag closeable={false} kind={rowData.status === 'Qualified' ? 'positive' : 'negative'}>
        {rowData['status']}
      </Tag>
    );
  };

  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTable
          value={items}
          showGridlines
          showSelectAll={false}
          header={header}
          globalFilter={globalFilter}
          emptyMessage="No records found"
          className="p-datatable-responsive-demo"
          selectionMode="multiple"
          selection={selectedRows}
          onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<DataTableValueArray>) =>
            setSelectedRows(e.value)
          }
        >
          <Column
            {...checkboxColumnProps({
              isAllSelected,
              isIndeterminate,
              selectedRows: selectedRows,
              setSelectedRows: setSelectedRows,
              tableData: items,
            })}
          />
          <Column field="name" header="Name" sortable={true} style={{ borderLeft: 'none' }} />
          <Column field="country" header="Country" sortable={true} />
          <Column field="representative" header="Representative" sortable={true} />
          <Column field="date" header="Date" sortable={true} />
          <Column field="status" header="Status" body={tagTemplate} sortable={true} />
          <Column field="phone" header="Phone" sortable={true} />
          <Column {...actionsColumnProps} />
        </DataTable>
      </div>
    </div>
  );
};

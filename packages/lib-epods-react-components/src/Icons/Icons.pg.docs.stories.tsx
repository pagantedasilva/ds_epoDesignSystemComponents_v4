import React, { useRef, useEffect, useState } from 'react';
import { Column } from '../Components/Column';
import { Input } from '../Components/Input';
import { DataTable } from '../Components/Data-table';

import { Primary } from '@storybook/addon-docs/blocks';
import { Verified } from './Verified';
import { data } from './Data';
import { playgroundStyles } from '../Utilities/utils/Storybook/Customs';
export default {
  title: 'Basics/Iconography/Icons',
  component: Verified,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Example = () => {
  const [items, setItems] = useState<any>([]);
  const [selectedRows, setSelectedRows] = useState(null);
  const [globalFilter, setGlobalFilter] = useState<any>(null);
  const toast = useRef<any>(null);
  const dt = useRef<any>(null);

  useEffect(() => {
    setItems(data);
  }, []);

  const header = (
    <>
      <div className="p-datatable-title p-datatable-divider d-flex justify-content-between">
        <h3 className="m-0">Iconography</h3>
        <div className="p-datatable-search">
          <Input
            type="search"
            onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
            placeholder="Global Search"
            aria-label="Real label"
            iconBefore="search"
          />
        </div>
      </div>
    </>
  );
  const onColReorder = () => {
    toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
  };

  const onRowReorder = (e: any) => {
    setItems(e.value);
  };

  const textBodyTemplate = (value) => {
    return <b>{value.data.text}</b>;
  };

  const tagBodyTemplate = (value) => {
    return value.data.tag;
  };

  const ligatureBodyTemplate = (value) => {
    return value.data.ligature;
  };

  const descriptionBodyTemplate = (value) => {
    return <code>{value.data.description}</code>;
  };

  const placeholder = 'Placeholder';

  return (
    <DataTable
      size="compact"
      ref={dt}
      value={items}
      header={header}
      globalFilter={globalFilter}
      rowsPerPage={25}
      emptyMessage="No records found."
      onSelectionChange={(e: any) => setSelectedRows(e.value)}
      reorderableColumns
      paginator
      onRowReorder={onRowReorder}
      onColReorder={onColReorder}
      paginatorTemplate="Label"
    >
      <Column
        field="tag"
        header="Icon"
        body={tagBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.tag"
        sortField="data.tag"
        style={{ width: '100px' }}
      />
      <Column
        field="ligature"
        header="Ligature"
        body={ligatureBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.ligature"
        sortField="data.ligature"
        style={{ width: '300px' }}
      />
      <Column
        field="text"
        header="Component name"
        body={textBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.text"
        sortField="data.text"
        style={{ width: '300px' }}
      />
      <Column
        field="description"
        header="Import"
        body={descriptionBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.description"
        sortField="data.description"
      />
    </DataTable>
  );
};

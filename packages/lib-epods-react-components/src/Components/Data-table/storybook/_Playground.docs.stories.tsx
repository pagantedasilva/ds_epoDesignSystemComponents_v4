import React, { createRef, useRef, useState } from 'react';
import { DataTable } from '..';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { data2 as data } from '../../Data-tree/storybook/exampleData';
import { Tag } from '../../Tag';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import {
  DataTableRowReorderEvent,
  DataTableSelectionMultipleChangeEvent,
  DataTableValueArray,
} from 'primereact/datatable';
import { DemoTableTitleWithSearch, checkboxColumnProps } from './helpers';

export default {
  title: 'Information/DataTable',
  component: DataTable,
  argTypes: argTypes,
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  header,
  footer,
  sortable,
  bordered,
  stripped,
  filter,
  size,
  paginatorTemplate,
  paginatorPosition,
  alwaysShowPaginator,
  paginator,
  rows,
  sortMode = 'multiple',
  sortingIconHide,
  ...args
}: any) => {
  const [items, setItems] = useState(data);

  const [globalFilterValue, setGlobalFilterValue] = useState<string | null>(null);
  const toast = useRef<{ show: (msg: unknown) => void } | null>(null);
  const dt = createRef();

  const [selectedCars3, setSelectedCars3] = useState<DataTableValueArray>([]);
  const [selectable, setSelectable] = useState(true);

  const isAllSelected = selectedCars3.length === items.length && items.length > 0;
  const isIndeterminate = selectedCars3.length > 0 && selectedCars3.length < items.length;

  const headerBar = (
    <div className="mt-n-s2">
      <DemoTableTitleWithSearch setGlobalFilter={setGlobalFilterValue} />
      <div className="border-top border-ds-light d-flex pt-m mx-n-l px-l align-items-center">
        <b>{selectedCars3?.length || 0} Selected </b>
        <Button size={size} className="ml-m" shape="first" disabled={!selectable} theme="secondary">
          Bulk action
        </Button>
        <Button size={size} shape="last" disabled={!selectable} theme="secondary">
          Bulk action
        </Button>
        <Button
          size={size}
          className="ml-m"
          theme="toggle"
          isSelected={!selectable}
          onClick={() => {
            setSelectable(!selectable);
          }}
        >
          Reorderable
        </Button>
      </div>
    </div>
  );

  const displaySelection = (data: typeof items) => {
    if (!data || data.length === 0) {
      return <div style={{ textAlign: 'left' }}>No Selection</div>;
    } else if (Array.isArray(data)) {
      return (
        <>
          {data.map((car, _i) => (
            <Tag key={`${_i.toString()}-${car?.data?.tag}`} closeable={false}>
              {car?.data?.tag}
            </Tag>
          ))}
        </>
      );
    } else {
      return <Tag closeable={false}>{data?.data?.tag}</Tag>;
    }
  };

  const footerBar = <h6 className="my-s">{displaySelection(selectedCars3)}</h6>;

  const onColReorder = () => {
    toast.current?.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
  };

  const onRowReorder = (e: DataTableRowReorderEvent<DataTableValueArray>) => {
    setItems(e.value);
  };

  const textBodyTemplate = (value: (typeof items)[number]) => {
    return (
      <>
        <span className="p-column-title">Title</span>
        <p className="text-semibold" style={{ whiteSpace: 'break-spaces' }}>
          {value.data.text}
        </p>
      </>
    );
  };

  const descriptionBodyTemplate = (value: (typeof items)[number]) => {
    return (
      <>
        <span className="p-column-title">Description</span>
        <p style={{ whiteSpace: 'break-spaces' }}>{value.data.description.substring(0, 150)}</p>
      </>
    );
  };

  const badgeBodyTemplate = (value: (typeof items)[number]) => {
    return (
      <>
        <span className="p-column-title">Number</span>
        <Badge theme="grey">{value.data.badge}</Badge>
      </>
    );
  };

  const buttonBodyTemplate = (value: (typeof items)[number]) => {
    return (
      <>
        <span className="p-column-title">Action</span>
        <Button onClick={() => console.log(dt)} theme="tertiary">
          {value.data.button}
        </Button>
      </>
    );
  };

  const placeholder = 'Filtered by...';

  return (
    <div style={{ minHeight: '350px', height: '800px' }}>
      <DataTable
        {...args}
        paginatorTemplate={paginatorTemplate}
        rows={rows}
        alwaysShowPaginator={alwaysShowPaginator}
        paginator={paginator}
        paginatorPosition={paginatorPosition}
        header={header && headerBar}
        footer={footer && footerBar}
        size={size}
        ref={dt}
        value={items}
        emptyMessage="No records found."
        onColReorder={onColReorder}
        globalFilter={globalFilterValue}
        onRowReorder={onRowReorder}
        selection={selectedCars3}
        dataKey="key"
        selectionMode="multiple"
        onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<DataTableValueArray>) => setSelectedCars3(e.value)}
        sortMode={sortMode}
        sortingIconHide={sortingIconHide}
        reorderableColumns={!selectable}
        reorderableRows={!selectable}
      >
        {!selectable && <Column rowReorder className="pr-0 w-0" />}
        {selectable && (
          <Column
            {...checkboxColumnProps({
              isAllSelected,
              isIndeterminate,
              selectedRows: selectedCars3,
              setSelectedRows: setSelectedCars3,
              tableData: items,
              dataKey: 'key',
            })}
          />
        )}

        <Column
          field="text"
          header="Title"
          body={textBodyTemplate}
          sortable={sortable}
          sortField="data.text"
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.text"
          style={{ width: '25%' }}
        />
        <Column
          field="description"
          header="Description"
          body={descriptionBodyTemplate}
          sortable={sortable}
          sortField="data.description"
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.tag"
          style={{ width: '55%' }}
        />
        <Column
          field="badge"
          header="Number"
          body={badgeBodyTemplate}
          sortable={sortable}
          sortField="data.badge"
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.badge"
          style={{ width: '120px' }}
        />
        <Column
          field="button"
          header="Action"
          body={buttonBodyTemplate}
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.button"
          style={{ width: '120px' }}
        />
      </DataTable>
    </div>
  );
};

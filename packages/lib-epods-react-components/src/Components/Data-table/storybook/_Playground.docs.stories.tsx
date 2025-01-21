import React, { createRef, useRef, useState } from 'react';
import { DataTable } from '..';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { data2 as data } from '../../Data-tree/storybook/exampleData';
import { Input } from '../../Input';
import { Tag } from '../../Tag';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Datatable',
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

  const [globalFilterValue, setGlobalFilter] = useState<any>(null);
  const toast = useRef<any>(null);
  const dt = createRef();

  const [selectedCars3, setSelectedCars3] = useState<any>(null);
  const [_selectable, _setSelectable] = useState(true);

  const globalSearchPlaceholder = 'Search';

  const headerBar = (
    <>
      <div className="mt-n-s2">
        <div className="d-flex align-items-center justify-content-between px-l">
          <h3 className="my-m">Table title</h3>
          <div className="p-datatable-search">
            <Input
              type="search"
              onChange={(e: any) => {
                setGlobalFilter((e.target as HTMLInputElement).value);
              }}
              placeholder={globalSearchPlaceholder}
              aria-label="Real label"
              iconBefore="search"
            />
          </div>
        </div>
        <span className="hr mx-n-s d-block my-0" />
        <div className="py-s  px-l">
          <b>{selectedCars3?.length || 0} Selected </b>
          <Button size={size} className="ml-m" shape="first" disabled={!_selectable} theme="secondary">
            Bulk action
          </Button>
          <Button size={size} shape="last" disabled={!_selectable} theme="secondary">
            Bulk action
          </Button>
          <Button
            size={size}
            className="ml-m"
            theme="toggle"
            isSelected={!_selectable}
            onClick={() => {
              _setSelectable(!_selectable);
            }}
          >
            Reordenable
          </Button>
        </div>
        <span className="hr mx-n-s d-block my-0" />
      </div>
    </>
  );

  const displaySelection = (data: any) => {
    if (!data || data.length === 0) {
      return <div style={{ textAlign: 'left' }}>No Selection</div>;
    } else {
      if (data instanceof Array) {
        return (
          <>
            {data.map((car, _i) => (
              <Tag closeable={false}>{car?.data?.tag}</Tag>
            ))}
          </>
        );
      } else {
        return <Tag closeable={false}>{data?.data?.tag}</Tag>;
      }
    }
  };

  const footerBar = <h6 className="my-s">{displaySelection(selectedCars3)}</h6>;

  const onColReorder = () => {
    toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
  };

  const onRowReorder = (e: any) => {
    setItems(e.value);
  };

  const textBodyTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Title</span>
        <p className="text-semibold" style={{ whiteSpace: 'break-spaces' }}>
          {value.data.text}
        </p>
      </>
    );
  };

  const descriptionBodyTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Description</span>
        <p style={{ whiteSpace: 'break-spaces' }}>{value.data.description.substring(0, 150)}</p>
      </>
    );
  };

  const badgeBodyTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Number</span>
        <Badge theme="grey">{value.data.badge}</Badge>
      </>
    );
  };

  const buttonBodyTemplate = (value) => {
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
        onSelectionChange={(e: any) => setSelectedCars3(e.value)}
        sortMode={sortMode}
        sortingIconHide={sortingIconHide}
      >
        {!_selectable && <Column rowReorder style={{ width: '0em', paddingRight: '0' }} />}
        {_selectable && <Column selectionMode="multiple" headerStyle={{ width: '3em' }} />}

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
          /* className={css({ verticalAlign: 'top' })} */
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

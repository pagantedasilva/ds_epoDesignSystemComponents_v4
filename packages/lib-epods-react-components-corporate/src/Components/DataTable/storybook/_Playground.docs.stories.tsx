import React, { useRef, useEffect, useState, createRef } from 'react';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { Button } from '../../Button';
import { Chip } from '../../Chip';
import { data2 as data } from '../../../../../lib-epods-react-components/src/Components/Data-tree/storybook/exampleData';
import { DataTable } from '..';
import { DataTableProps } from '../types';
import { Input } from '../../Input';
import { argTypes } from './config/argTypes';
import { Badge } from '@epo/epods-react-components';

export default {
  title: 'Information/Datatable',
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const Playground = ({
  header,
  footer,
  responsiveLayout,
  reorderableColumns,
  sortable,
  showGridlines,
  stripedRows,
  filter,
  filterAdvanced,
  selectable,
  size,
  verticalCellAligment,
  paginatorPosition,
  rows = 5,
  alwaysShowPaginator,
  paginator,
  scrollable,
  scrollHeight = '400px',
  selectionMode,
  rowHover,
  resizableColumns,
  frozen,
}: DataTableProps) => {
  const [items, setItems] = useState<DataTableProps[]>([]);

  const [globalFilterValue, setGlobalFilter] = useState<any>(null);
  const toast = useRef<any>(null);
  const dt = createRef();

  const [selectedCars3, setSelectedCars3] = useState<DataTableProps[] | null>(null);
  const [_selectable, _setSelectable] = useState(true);

  const globalSearchPlaceholder = 'Search';

  useEffect(() => {
    setItems(data);
  }, []);

  const updateTextByKey = (data, keyToUpdate, field, newValue) => {
    if (data.key === keyToUpdate) {
      if (field in data.data) {
        data.data[field] = newValue;
      }
      return data;
    }

    if (data.children && data.children.length > 0) {
      data.children = data.children.map((child) => updateTextByKey(child, keyToUpdate, field, newValue));
    }

    return data;
  };

  const headerBar = () => {
    const _size = size == 'small' ? 'small' : 'medium';

    return (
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
              />
            </div>
          </div>
          <span className="hr mx-n-s d-block my-0" />
          <div className="py-s  px-l">
            <b>{selectedCars3?.length ?? 0} Selected </b>
            <Button size={_size} className="ml-m" shape="first" disabled={!_selectable} theme="secondary">
              Bulk action
            </Button>
            <Button size={_size} shape="last" disabled={!_selectable} theme="secondary">
              Bulk action
            </Button>
            <Button
              size={_size}
              className="ml-m"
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
  };

  const displaySelection = (data: any) => {
    if (!data || data.length === 0) {
      return <div style={{ textAlign: 'left' }}>No Selection</div>;
    } else {
      if (data instanceof Array) {
        return (
          <>
            {data.map((car, _i) => (
              <Chip isDeletable={false}>{car?.data?.tag}</Chip>
            ))}
          </>
        );
      } else {
        return <Chip isDeletable={false}>{data?.data?.tag}</Chip>;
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
        <p className="text-semibold" style={{ whiteSpace: 'break-spaces' }}>
          {value.data.text}
        </p>
      </>
    );
  };

  const descriptionBodyTemplate = (value) => {
    return (
      <>
        <p style={{ whiteSpace: 'break-spaces' }}>{value.data.description.substring(0, 150)}</p>
      </>
    );
  };

  const badgeBodyTemplate = (value) => {
    return (
      <>
        <Badge theme="grey">{value.data.badge}</Badge>
      </>
    );
  };

  const buttonBodyTemplate = (value) => {
    const _size = size == 'small' ? 'small' : 'medium';
    return (
      <>
        <Button onClick={() => console.log(dt)} theme="tertiary" className="my-n-m" size={_size}>
          {value.data.button}
        </Button>
      </>
    );
  };

  const placeholder = 'Filtered by...';

  return (
    <div style={{ minHeight: '350px', height: '800px' }}>
      <DataTable
        rows={rows}
        resizableColumns={resizableColumns}
        rowsPerPageOptions={rows}
        rowHover={rowHover}
        size={size}
        ref={dt}
        paginator={paginator}
        paginatorPosition={paginatorPosition}
        alwaysShowPaginator={alwaysShowPaginator}
        value={items}
        responsiveLayout={responsiveLayout}
        header={header && headerBar}
        footer={footer && footerBar}
        showGridlines={showGridlines}
        stripedRows={stripedRows}
        reorderableColumns={reorderableColumns}
        verticalCellAligment={verticalCellAligment}
        emptyMessage="No records found."
        onColReorder={onColReorder}
        globalFilter={globalFilterValue}
        onRowReorder={onRowReorder}
        selection={selectedCars3}
        onSelectionChange={(e: any) => setSelectedCars3(e.value)}
        filterDisplay={filter ? (filterAdvanced ? 'menu' : 'row') : ''}
        scrollable={scrollable}
        scrollHeight={scrollable && scrollHeight}
        selectionMode={selectionMode}
      >
        {selectable && !_selectable && (
          <Column frozen={frozen} rowReorder style={{ width: '0em', paddingRight: '0' }} />
        )}
        {selectable && _selectable && (
          <Column
            frozen={frozen}
            selectionMode={selectionMode === 'single' ? 'single' : 'multiple'}
            headerStyle={{ width: '3em' }}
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
          frozen={frozen}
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
          style={{ width: '120px' }}
        />
        <Column field="button" header="Action" body={buttonBodyTemplate} style={{ width: '120px' }} />
      </DataTable>
    </div>
  );
};

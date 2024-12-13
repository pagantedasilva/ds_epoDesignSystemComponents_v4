import React, { useRef, useEffect, useState, createRef } from 'react';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import {
  data2 as data,
} from '../../../../../lib-epods-react-components/src/Components/Data-tree/storybook/exampleData';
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
  editMode,
  scrollable,
  scrollHeight = '400px',
  selectionMode,
}: DataTableProps) => {
  const [items, setItems] = useState<DataTableProps[]>([]);

  const [globalFilterValue, setGlobalFilter] = useState<any>(null);
  const toast = useRef<any>(null);
  const dt = createRef();

  const [selectedCars3, setSelectedCars3] = useState<DataTableProps[] | null >(null);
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
      data.children = data.children.map((child) =>
        updateTextByKey(child, keyToUpdate, field, newValue)
      );
    }
  
    return data;
  };

  const cellEditor = (options) => {
    return (
      <input
        type="text"
        value={options.value || ''}
        onChange={(e) => options.editorCallback(e.target.value)}
        style={{ width: '100%' }}
      />
    );
  };

  const onCellEditComplete = (e) => {
    const { rowData, field, newValue } = e;
    if (field) {
      setItems((prevItems) =>
        prevItems.map((item) => updateTextByKey(item, rowData.key, field, newValue))
      );
    }
    console.log('rowData:', rowData);
  };

  

  const headerBar = () => {
    const _size = size == 'small' ? 'compact' : 'default';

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
        {/* <span className="p-column-title">Title</span> */}
        <p className="text-semibold" style={{ whiteSpace: 'break-spaces' }}>
          {value.data.text}
        </p>
      </>
    );
  };

  const descriptionBodyTemplate = (value) => {
    return (
      <>
        {/* <span className="p-column-title">Description</span> */}
        <p style={{ whiteSpace: 'break-spaces' }}>{value.data.description.substring(0, 150)}</p>
      </>
    );
  };

  const badgeBodyTemplate = (value) => {
    return (
      <>
        {/* <span className="p-column-title">Number</span> */}
       <Badge theme="grey">{value.data.badge}</Badge>
      </>
    );
  };

  const buttonBodyTemplate = (value) => {
    const _size = size == 'small' ? 'compact' : 'default';
    return (
      <>
        {/* <span className="p-column-title">Action</span> */}
        <Button onClick={() => console.log(dt)} theme="tertiary" className="my-n-m" size={_size}>
          {value.data.button}
        </Button>
      </>
    );
  };

  const placeholder = 'Filtered by...';

  console.log("responsiveLayout", responsiveLayout)

  return (
    <div style={{ minHeight: '350px', height: '800px' }}>
      <DataTable
        rows={rows}
        rowsPerPageOptions={rows}
        alwaysShowPaginator={alwaysShowPaginator}
        paginator={paginator}
        paginatorPosition={paginatorPosition}
        header={header && headerBar}
        footer={footer && footerBar}
        showGridlines={showGridlines}
        stripedRows={stripedRows}
        reorderableColumns={reorderableColumns}
        verticalCellAligment={verticalCellAligment}
        size={size}
        ref={dt}
        value={items}
        emptyMessage="No records found."
        onColReorder={onColReorder}
        globalFilter={globalFilterValue}
        onRowReorder={onRowReorder}
        selection={selectedCars3}
        onSelectionChange={(e: any) => setSelectedCars3(e.value)}
        filterDisplay={filterAdvanced ? 'menu' : 'row'}
        editMode={editMode}
        scrollable={scrollable}
        scrollHeight={scrollable && scrollHeight}
        selectionMode={selectionMode}
        responsiveLayout={responsiveLayout}
    /*     className={responsiveLayout === "stack"? "p-datatble-stack" : ""} */
      >
        {selectable &&
          (_selectable ? (
            <Column selectionMode={selectionMode} style={{ width: '3em' }} />
          ) : (
            <Column rowReorder style={{ width: '0em', paddingRight: '0' }} />
          ))}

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
          editor={(options) => cellEditor(options)}
          onCellEditComplete={onCellEditComplete}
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
          /* filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.badge" */               
          style={{ width: '120px' }}
        />
        <Column
          field="button"
          header="Action"
          body={buttonBodyTemplate}
          /*  filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.button" */
          style={{ width: '120px' }}
        />
      </DataTable>
    </div>
  );
};

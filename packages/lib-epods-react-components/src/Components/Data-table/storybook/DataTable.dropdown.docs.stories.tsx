import React, { useRef, useState } from 'react';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { leads } from './mockData/exampleData';
import { DataTable } from '..';

import { Dropdown } from '../../Dropdown';
import { Textarea } from '../../Textarea';

export default {
  title: 'Information/DataTable',
  component: DataTable,
  argTypes: {
    id: { table: { disable: true } },
    value: { table: { disable: true } },
    header: { table: { disable: true } },
    footer: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    tableStyle: { table: { disable: true } },
    tableClassName: { table: { disable: true } },
    paginator: { table: { disable: false } },
    paginatorPosition: { table: { disable: true } },
    alwaysShowPaginator: { table: { disable: false } },
    paginatorTemplate: { table: { disable: false } },
    paginatorLeft: { table: { disable: true } },
    paginatorRight: { table: { disable: true } },
    pageLinkSize: { table: { disable: true } },
    rowsPerPageOptions: { table: { disable: true } },
    currentPageReportTemplate: { table: { disable: true } },
    first: { table: { disable: true } },
    rows: { table: { disable: true } },
    totalRecords: { table: { disable: true } },
    lazy: { table: { disable: true } },
    sortField: { table: { disable: true } },
    sortOrder: { table: { disable: true } },
    multiSortMeta: { table: { disable: true } },
    sortMode: { table: { disable: true } },
    defaultSortOrder: { table: { disable: true } },
    removableSort: { table: { disable: true } },
    emptyMessage: { table: { disable: true } },
    selectionMode: { table: { disable: true } },
    selection: { table: { disable: true } },
    contextMenuSelection: { table: { disable: true } },
    compareSelectionBy: { table: { disable: true } },
    dataKey: { table: { disable: true } },
    metaKeySelection: { table: { disable: true } },
    headerColumnGroup: { table: { disable: true } },
    footerColumnGroup: { table: { disable: true } },
    frozenHeaderColumnGroup: { table: { disable: true } },
    frozenFooterColumnGroup: { table: { disable: true } },
    rowExpansionTemplate: { table: { disable: true } },
    expandedRows: { table: { disable: true } },
    responsive: { table: { disable: true } },
    resizableColumns: { table: { disable: true } },
    columnResizeMode: { table: { disable: true } },
    reorderableColumns: { table: { disable: true } },
    filters: { table: { disable: true } },
    globalFilter: { table: { disable: true } },
    filterLocale: { table: { disable: true } },
    scrollable: { table: { disable: true } },
    scrollHeight: { table: { disable: true } },
    virtualScroll: { table: { disable: true } },
    virtualScrollDelay: { table: { disable: true } },
    virtualRowHeight: { table: { disable: true } },
    frozenWidth: { table: { disable: true } },
    frozenValue: { table: { disable: true } },
    csvSeparator: { table: { disable: true } },
    exportFilename: { table: { disable: true } },
    rowGroupMode: { table: { disable: true } },
    autoLayout: { table: { disable: true } },
    rowClassName: { table: { disable: true } },
    rowGroupHeaderTemplate: { table: { disable: true } },
    rowGroupFooterTemplate: { table: { disable: true } },
    loading: { table: { disable: true } },
    loadingIcon: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    stateKey: { table: { disable: true } },
    stateStorage: { table: { disable: true } },
    editMode: { table: { disable: true } },
    exportFunction: { table: { disable: true } },
    expandableRowGroups: { table: { disable: true } },
    groupField: { table: { disable: true } },
    rowHover: { table: { disable: true } },
    showSelectionElement: { table: { disable: true } },
    showReorderElement: { table: { disable: true } },
    onSelectionChange: { table: { disable: true } },
    onContextMenuSelectionChange: { table: { disable: true } },
    onRowToggle: { table: { disable: true } },
    onColumnResizeEnd: { table: { disable: true } },
    onSort: { table: { disable: true } },
    onAllRowsSelect: { table: { disable: true } },
    onPage: { table: { disable: true } },
    onFilter: { table: { disable: true } },
    onVirtualScroll: { table: { disable: true } },
    onRowClick: { table: { disable: true } },
    onRowDoubleClick: { table: { disable: true } },
    onRowSelect: { table: { disable: true } },
    onRowUnselect: { table: { disable: true } },
    onRowExpand: { table: { disable: true } },
    onRowCollapse: { table: { disable: true } },
    onContextMenu: { table: { disable: true } },
    onColReorder: { table: { disable: true } },
    onRowReorder: { table: { disable: true } },
    onValueChange: { table: { disable: true } },
    rowEditorValidator: { table: { disable: true } },
    onRowEditInit: { table: { disable: true } },
    onRowEditSave: { table: { disable: true } },
    onRowEditCancel: { table: { disable: true } },
    customSaveState: { table: { disable: true } },
    customRestoreState: { table: { disable: true } },
    onStateSave: { table: { disable: true } },
    onStateRestore: { table: { disable: true } },
    forwardedRef: { table: { disable: true } },
    stripped: { table: { disable: true } },
    bordered: { table: { disable: true } },
    columns: { table: { disable: true } },
    hideColumns: { table: { disable: true } },
    justifyCenterHeader: { table: { disable: true } },
    sortingIconHide: { table: { disable: false } },
  },
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

const options = [
  { label: 'AntiqueWhite', id: '#FAEBD7' },
  { label: 'Aqua', id: '#00FFFF' },
  { label: 'Aquamarine', id: '#7FFFD4' },
  { label: 'Azure', id: '#F0FFFF' },
  { label: 'Beige', id: '#F5F5DC' },
];

export const DataTableAndDropdownCell = (props: any) => {
  const [selectedRows, setSelectedRows] = useState(null);
  const [globalFilter, setGlobalFilter] = useState<any>(null);

  const header = (
    <div className="p-datatable-title p-datatable-divider">
      <h3 style={{ fontWeight: 'bold' }}>Simple table</h3>
      <div style={{ width: '400px', marginLeft: '40px' }}>
        <Input
          placeholder="Global Search"
          iconBefore="search"
          onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
        />
      </div>
    </div>
  );
  const actionTemplate = () => {
    return (
      <div>
        <Button iconBefore="more_vert" theme="minimal"></Button>
      </div>
    );
  };
  const tagTemplate = (rowData: any) => {
    return (
      <Tag closeable={false} variant={'solid'} kind="neutral">
        {rowData['status']}
      </Tag>
    );
  };

  const dropdownTemplate = () => {
    const [value, setValue] = React.useState<any>([{ label: 'Azure', id: '#F0FFFF' }])

    return <Dropdown
      value={value}
      onChange={(params) => {
        setValue(params.value)
      }}
      options={options}
    ></Dropdown>
  };

  const textareaTemplate = () => {
    const [value, setValue] = React.useState<any>('')

    return <Textarea
      placeholder="'Fill your comments'"
      id="textarea"
      value={value}
      onChange={(e: any) => setValue(e.target.value)}
    ></Textarea>
  }

  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTable
          value={leads}
          header={header}
          globalFilter={globalFilter}
          emptyMessage="No records found"
          className="p-datatable-responsive-demo"
          selectionMode="checkbox"
          selection={selectedRows}
          onSelectionChange={(e: any) => {
            console.log('onSelectionChange', e);
            setSelectedRows(e.value);
          }}
          onRowClick={() => console.log('onRowClick')}
        >
          <Column selectionMode="multiple" style={{ width: '3em' }} />
          <Column
            field="status"
            header="Status"
            body={dropdownTemplate}
            sortable={true}
            filter
            filterPlaceholder="Dropdown selection"
          />
          <Column
            field="comments"
            header="Comments"
            body={textareaTemplate}
            sortable={true}
            filter
          />
          <Column
            field="name"
            header="Name"
            sortable={true}
            filter
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
          />
          <Column
            field="country"
            header="Country"
            sortable={true}
            filter
            filterPlaceholder="Search by country"
            filterMatchMode="contains"
          />
          <Column
            field="representative"
            header="Representative"
            sortable={true}
            filter
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
          />
          <Column field="date" header="Date" sortable={true} filter filterPlaceholder="Search by date" />
          <Column
            field="status"
            header="Status"
            body={tagTemplate}
            sortable={true}
            filter
            filterPlaceholder="Search by country"
          />
          <Column
            field="phone"
            header="Phone"
            sortable={true}
            filter
            filterPlaceholder="Search by phone"
            filterMatchMode="contains"
          />
          <Column
            body={actionTemplate}
            style={{ textAlign: 'center', width: '8em' }}
            header={
              <div style={{ display: 'inline-block' }}>
                <Button iconBefore="settings" theme="minimal"></Button>
              </div>
            }
          />
        </DataTable>
      </div>
    </div>
  );
};

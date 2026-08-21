import React, { useState } from 'react';
import { Column } from '../../Column';
import { leads } from './mockData/exampleData';
import { DataTable } from '..';
import { Select } from '../../Select';
import { Textarea } from '../../Textarea';
import { DemoTableTitleWithSearch, actionsColumnProps, checkboxColumnProps, tagTemplate } from './helpers';
import { Value } from '../../Select/types';
import { DataTableSelectionMultipleChangeEvent, DataTableValueArray } from 'primereact/datatable';

export default {
  title: 'Information/DataTable/Edit',
  component: DataTable,
};

const options = [
  { label: 'AntiqueWhite', id: '#FAEBD7' },
  { label: 'Aqua', id: '#00FFFF' },
  { label: 'Aquamarine', id: '#7FFFD4' },
  { label: 'Azure', id: '#F0FFFF' },
  { label: 'Beige', id: '#F5F5DC' },
];

export const DataTableAndDropdownCell = () => {
  const [selectedRows, setSelectedRows] = useState<DataTableValueArray>([]);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);

  const header = <DemoTableTitleWithSearch setGlobalFilter={setGlobalFilter} />;

  const dropdownTemplate = () => {
    const [value, setValue] = React.useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

    return (
      <Select
        value={value}
        onChange={(params) => {
          setValue(params.value);
        }}
        options={options}
      ></Select>
    );
  };

  const textareaTemplate = () => {
    const [value, setValue] = React.useState<string>('');

    return (
      <Textarea
        placeholder="'Fill your comments'"
        id="textarea"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setValue(e.target.value)}
      ></Textarea>
    );
  };

  const isAllSelected = selectedRows.length === leads.length && leads.length > 0;
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < leads.length;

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
          onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<DataTableValueArray>) => {
            setSelectedRows(e.value);
          }}
          onRowClick={() => console.log('onRowClick')}
          showSelectAll={false}
        >
          <Column
            {...checkboxColumnProps({
              isAllSelected: isAllSelected,
              isIndeterminate: isIndeterminate,
              selectedRows,
              setSelectedRows,
              tableData: leads,
            })}
          />
          <Column
            field="status"
            header="Status"
            body={dropdownTemplate}
            sortable
            filter
            filterPlaceholder="Dropdown selection"
          />
          <Column field="comments" header="Comments" body={textareaTemplate} sortable filter />
          <Column
            field="name"
            header="Name"
            sortable
            filter
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
          />
          <Column
            field="country"
            header="Country"
            sortable
            filter
            filterPlaceholder="Search by country"
            filterMatchMode="contains"
          />
          <Column
            field="representative"
            header="Representative"
            sortable
            filter
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
          />
          <Column field="date" header="Date" sortable filter filterPlaceholder="Search by date" />
          <Column
            field="status"
            header="Status"
            body={tagTemplate}
            sortable
            filter
            filterPlaceholder="Search by country"
          />
          <Column
            field="phone"
            header="Phone"
            sortable
            filter
            filterPlaceholder="Search by phone"
            filterMatchMode="contains"
          />
          <Column {...actionsColumnProps} />
        </DataTable>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { DataTable } from '..';
import { leads, statuses } from './mockData/exampleData';
import { Datepicker } from '../../Datepicker';
import { Column } from '../../Column';
import { Select } from '../../Select';
import { DemoTableTitleWithSearch, actionsColumnProps, checkboxColumnProps, tagTemplate } from './helpers';
import { Value } from '../../Select/types';
import { OnChangeParams } from 'baseui/select';
import { DataTableSelectionMultipleChangeEvent, DataTableValueArray } from 'primereact/datatable';
import { parseDate } from './utils';
import { ColumnFilterElementTemplateOptions } from 'primereact/column';

export default {
  title: 'Information/DataTable/Filter',
  component: DataTable,
};

export const MultipleFilters = () => {
  const [selectedRows, setSelectedRows] = useState<DataTableValueArray>([]);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<Value | undefined>(undefined);

  const leadsFormatted = leads.map((rec) => ({
    ...rec,
    dateStr: rec.date,
    date: parseDate(rec.date || ''),
  }));

  const isAllSelected = selectedRows?.length === leadsFormatted.length && leadsFormatted.length > 0;
  const isIndeterminate = selectedRows?.length > 0 && selectedRows?.length < leadsFormatted.length;

  const header = <DemoTableTitleWithSearch setGlobalFilter={setGlobalFilter} />;

  const onStatusChange = (event: OnChangeParams, options: ColumnFilterElementTemplateOptions) => {
    if (event.value.length) {
      setSelectedStatus([event.value[0]]);
      options.filterCallback(event.value[0].label);
    }
  };

  const statusFilter = (options: ColumnFilterElementTemplateOptions) => (
    <Select
      placeholder="Select a Status"
      value={selectedStatus}
      options={statuses}
      onChange={(e) => onStatusChange(e, options)}
      clearable
    />
  );

  const onDateChange = (
    event: { date: Date | undefined | null | Array<Date | undefined | null> },
    options: ColumnFilterElementTemplateOptions
  ) => {
    if (event.date) {
      options.filterCallback(event.date);
    }
  };

  const dateFilter = (options: ColumnFilterElementTemplateOptions) => (
    <Datepicker
      clearable
      onChange={(e) => onDateChange(e, options)}
      onClose={() => console.log('Datepicker - onClose is called')}
    />
  );

  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTable
          value={leadsFormatted}
          showGridlines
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
              selectedRows,
              setSelectedRows,
              tableData: leadsFormatted,
            })}
          />
          <Column
            field="name"
            header="Name"
            sortable={true}
            filter
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
            style={{ borderLeft: 'none' }}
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
          <Column
            field="dateStr"
            header="Date"
            sortable={true}
            filter
            filterElement={(options) => dateFilter(options)}
            filterField="date"
            dataType="date"
          />
          <Column
            field="status"
            header="Status"
            body={tagTemplate}
            sortable={true}
            filter
            filterElement={statusFilter}
          />
          <Column
            field="phone"
            header="Phone"
            sortable={true}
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

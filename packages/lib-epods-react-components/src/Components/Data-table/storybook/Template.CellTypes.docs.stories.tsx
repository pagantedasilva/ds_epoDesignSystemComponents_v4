import React, { useState } from 'react';
import { DataTable } from '..';
import { Input } from '../../Input';
import { Value } from '../../Select/types';
import { Select } from '../../Select';
import { ColumnFilterElementTemplateOptions } from 'primereact/column';
import { Column } from '../../Column';
import { leads } from './mockData/exampleData';
import { Datepicker } from '../../Datepicker';
import { Feedback } from '../../Feedback';
import { parseDate } from './utils';
import { DemoTableTitleWithSearch, actionsColumnProps, tagTemplate } from './helpers';
import { DataTableSelectionMultipleChangeEvent, DataTableValue, DataTableValueArray } from 'primereact/datatable';

export default {
  title: 'Information/DataTable/Template',
  component: DataTable,
};

export const CellTypes = () => {
  const [selectedRows, setSelectedRows] = useState<DataTableValueArray>([]);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);

  const leadsFormatted = leads.map((rec) => ({
    ...rec,
    dateStr: rec.date,
    date: parseDate(rec.date),
  }));

  const header = <DemoTableTitleWithSearch setGlobalFilter={setGlobalFilter} />;

  const dropdownTemplate = (props: DataTableValue) => {
    const options = [
      { label: 'AntiqueWhite', id: '#FAEBD7' },
      { label: 'Aqua', id: '#00FFFF' },
      { label: 'Aquamarine', id: '#7FFFD4' },
      { label: 'Azure', id: '#F0FFFF' },
      { label: 'Beige', id: '#F5F5DC' },
    ];

    const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
    return (
      <div style={{ width: '120px' }}>
        <Select
          key={props.id}
          value={value}
          onChange={(params) => setValue(params.value)}
          options={options}
          overrides={{
            DropdownContainer: {
              style: () => ({
                width: `400px`,
              }),
            },
          }}
        ></Select>
      </div>
    );
  };

  const dateFilterTemplate = (options: ColumnFilterElementTemplateOptions) => {
    return (
      <div>
        <Datepicker
          value={options.value}
          clearable
          onChange={(change) => {
            if (change.date) {
              options.filterApplyCallback(change.date);
            }
          }}
          size="compact"
        />
      </div>
    );
  };

  const textFilterTemplate = (options: ColumnFilterElementTemplateOptions, placeholder: string) => {
    return (
      <div>
        <Input
          type="search"
          onChange={(e) => {
            options.filterApplyCallback(e.target.value);
          }}
          placeholder={placeholder}
          size="compact"
        />
      </div>
    );
  };

  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTable
          dataKey="id"
          value={leadsFormatted}
          showGridlines
          header={header}
          globalFilter={globalFilter}
          emptyMessage={
            <Feedback
              text={
                <>
                  No results found for <b>keyword</b>.
                </>
              }
              kind="warning"
              displayTitleOnTooltip
              closeable={false}
            />
          }
          selectionMode="multiple"
          filterDisplay="row"
          selection={selectedRows}
          onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<DataTableValueArray>) =>
            setSelectedRows(e.value)
          }
        >
          <Column field="status" header="Status" body={(data) => dropdownTemplate(data)} sortable={true} />
          <Column
            field="name"
            header="Name"
            sortable={true}
            filter
            showFilterMenu={false}
            filterMatchMode="contains"
            filterElement={(options) => textFilterTemplate(options, 'Search by name')}
          />
          <Column
            field="country"
            header="Country"
            sortable={true}
            filter
            showFilterMenu={false}
            filterMatchMode="contains"
            filterElement={(options) => textFilterTemplate(options, 'Search by country')}
          />
          <Column
            field="representative"
            header="Representative"
            sortable={true}
            filter
            showFilterMenu={false}
            filterMatchMode="contains"
            filterElement={(options) => textFilterTemplate(options, 'Search by jyg')}
          />
          <Column
            field="date"
            header="Date"
            dataType="date"
            sortable={true}
            filter
            filterPlaceholder="Search by date"
            filterElement={dateFilterTemplate}
            body={(rowData) => rowData.dateStr}
          />
          <Column
            field="status"
            header="Status"
            body={tagTemplate}
            sortable={true}
            filter
            showFilterMenu={false}
            filterMatchMode="contains"
            filterElement={(options) => textFilterTemplate(options, 'Search by status')}
          />
          <Column
            field="phone"
            header="Phone"
            sortable={true}
            filter
            showFilterMenu={false}
            filterMatchMode="contains"
            filterElement={(options) => textFilterTemplate(options, 'Search by phone')}
          />
          <Column {...actionsColumnProps} />
        </DataTable>
      </div>
    </div>
  );
};

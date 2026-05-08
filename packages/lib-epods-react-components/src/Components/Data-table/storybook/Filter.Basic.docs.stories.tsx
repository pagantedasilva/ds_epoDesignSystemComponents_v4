import React, { useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Select } from '../../Select';
import { ColumnFilterElementTemplateOptions } from 'primereact/column';
import { carBrands } from '../../Data-tree/storybook/exampleData';
import { dataCarsExtended } from './mockData/exampleData';
import { Datepicker } from '../../Datepicker';
import { Input } from '../../Input';
import { parseDate } from './utils';
import { OnChangeParams } from 'baseui/select';
import { Value } from '../../Select/types';

export default {
  title: 'Information/DataTable/Filter',
  component: DataTable,
};

export const Basic = () => {
  const [selectedBrand, setSelectedBrand] = useState<Value>([]);

  const dataCarsFormatted = dataCarsExtended.map((rec) => ({
    ...rec,
    dateStr: rec.manifacturedate,
    manifacturedate: parseDate(rec.manifacturedate || ''),
  }));

  const onBrandChange = (event: OnChangeParams, options: ColumnFilterElementTemplateOptions) => {
    if (event.value.length == 0) {
      setSelectedBrand([]);
      options.filterApplyCallback([]);
    } else {
      setSelectedBrand([event.value[0]]);
      options.filterApplyCallback([event.value[0].label]);
    }
  };
  const brandFilter = (options: ColumnFilterElementTemplateOptions) => {
    return (
      <Select
        placeholder="Select a Brand"
        value={selectedBrand}
        options={carBrands}
        onChange={(e) => onBrandChange(e, options)}
        clearable
        aria-label="Select a brand"
        size="compact"
      />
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
  const textFilterTemplate = (options: ColumnFilterElementTemplateOptions) => {
    return (
      <div>
        <Input
          type="search"
          onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            options.filterApplyCallback(e.target.value);
          }}
          placeholder={`${options.field} contains`}
          size="compact"
        />
      </div>
    );
  };

  return (
    <DataTable value={dataCarsFormatted} emptyMessage="No records found" filterDisplay="row">
      <Column
        field="year"
        header="Model year"
        filter
        showFilterMenu={false}
        showClearButton={false}
        filterMatchMode="contains"
        filterElement={textFilterTemplate}
        style={{ width: '25%' }}
      />
      <Column
        field="manifacturedate"
        header="Manifacture date"
        dataType="date"
        filter
        filterPlaceholder="Search by date"
        filterElement={dateFilterTemplate}
        body={(rowData) => rowData.dateStr}
        style={{ width: '25%' }}
      />
      <Column
        field="brand"
        filter
        filterElement={(options) => brandFilter(options)}
        header="Brand"
        showFilterMenu={false}
        showClearButton={false}
        filterMatchMode="contains"
        filterPlaceholder="Brand contains"
        style={{ width: '25%' }}
      />
      <Column
        field="color"
        filter
        header="Color"
        showFilterMenu={false}
        showClearButton={false}
        filterMatchMode="contains"
        filterElement={(options) => textFilterTemplate(options)}
        style={{ width: '25%' }}
      />
    </DataTable>
  );
};

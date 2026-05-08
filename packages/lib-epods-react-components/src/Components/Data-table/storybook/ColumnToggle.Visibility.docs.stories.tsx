import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { DataTable } from '..';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Column } from '../../Column';
import { Select } from '../../Select';
import { OnChangeParams } from 'baseui/select';
import { Columns } from './utils';

export default {
  title: 'Information/DataTable/ColumnToggle',
  component: DataTable,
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

export const Visibility = () => {
  interface Cars {
    brand: string;
    year: number;
    color: string;
    vin: string;
  }

  const [products, setProducts] = useState<Cars[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<Columns[]>([]);

  const columns = [
    { field: 'brand', header: 'Brand' },
    { field: 'year', header: 'Year' },
    { field: 'color', header: 'Color' },
  ];

  const initialColumns = [{ field: 'brand', header: 'Brand' }];

  const dataCars = [
    { brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
    { brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
    { brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
    { brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
    { brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
    { brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' },
    { brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' },
    { brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
    { brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
    { brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
  ];
  const [css] = useStyletron();

  const onColumnToggle = (event: OnChangeParams) => {
    const selectedColumns = event.value;
    const orderedSelectedColumns = columns?.filter((col) =>
      selectedColumns.some((sCol) => {
        return sCol.id === col.field;
      })
    );

    setSelectedColumns(orderedSelectedColumns);
  };

  const headerContent = (
    <div className={'ml-auto'} style={{ width: '320px' }}>
      <Select
        size="compact"
        icon="search"
        multi
        onChange={(e: OnChangeParams) => {
          onColumnToggle(e);
        }}
        value={selectedColumns?.map((value) => {
          return { id: value.field, label: value.header };
        })}
        options={columns?.map((value) => {
          return { id: value.field, label: value.header };
        })}
      />
    </div>
  );

  useEffect(() => {
    setProducts(dataCars);
    setSelectedColumns(initialColumns);
  }, []);

  const dynamicColumns = selectedColumns.map((col, i) => {
    return <Column key={col.field} field={col.field} header={col.header} />;
  });

  return (
    <div>
      <div className="card">
        <DataTable value={products} header={headerContent}>
          <Column field="vin" header="Code" />
          {dynamicColumns}
        </DataTable>
      </div>
    </div>
  );
};

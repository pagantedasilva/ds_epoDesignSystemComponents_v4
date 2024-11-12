import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { DataTableCorporate } from '..';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { Dropdown } from '../../Dropdown';

export default {
  title: 'Information/DataTable/Behaviors',
  component: DataTableCorporate,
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

export const ColumnsHide = () => {
  interface Columns {
    field: string;
    header: string;
  }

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

  const onColumnToggle = (event: any) => {
    const selectedColumns = event.value;
    const orderedSelectedColumns =
      columns &&
      columns.filter((col: any) =>
        selectedColumns.some((sCol: any) => {
          return sCol.id === col.field;
        })
      );

    setSelectedColumns(orderedSelectedColumns);
  };

  const headerContent = (
    <div className={'p-m'}>
      <div className={'border-bottom border-light'}>
        <div className={'p-s ml-auto ' + css({ width: '320px' })}>
          <Dropdown
            //size="compact"
            icon="search"
            multi
            onChange={(e: any) => onColumnToggle(e)}
            value={selectedColumns?.map((value) => {
              return { id: value.field, label: value.header };
            })}
            options={columns?.map((value) => {
              return { id: value.field, label: value.header };
            })}
          />
        </div>
      </div>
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
        <DataTableCorporate value={products} header={headerContent}>
          <Column field="vin" header="Code" />
          {dynamicColumns}
        </DataTableCorporate>
      </div>
    </div>
  );
};

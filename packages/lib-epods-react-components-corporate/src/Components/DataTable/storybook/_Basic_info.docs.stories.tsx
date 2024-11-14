import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export default {
  title: 'Information/DataTable/Variants',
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

export const info = () => {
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
    { field: 'vin', header: 'Code' },
    { field: 'brand', header: 'Brand' },
    { field: 'year', header: 'Year' },
    { field: 'color', header: 'Color' },
  ];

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
    { brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
    { brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
    { brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
  ];

  useEffect(() => {
    setProducts(dataCars);
    setSelectedColumns(columns);
  }, []);

  const dynamicColumns = selectedColumns.map((col, i) => {
    return (
      <Column
        className="w-300"
        style={i === 0 ? { backgroundColor: '#F6F7F8' } : {}}
        key={col.field}
        body={(data, ColumnBodyOptions) => (
          <div key={col.field}>
            <div className="d-flex justify-content-space-between" style={{ flexDirection: 'column' }}>
              {i === 0 && (
                <div
                className="d-flex align-items-center justify-content-center"
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: ColumnBodyOptions.rowIndex + 1 >= 10 ? '29px' : '20px',
                  height: '20px',
                  borderRadius: ColumnBodyOptions.rowIndex + 1 >= 10 ? '45%' : '50%',
                  backgroundColor: '#404955',
                  color: 'white',
                  fontSize: '16px',
                  lineHeight: '20px',
                  fontWeight: '600',
                  transform: 'translateY(3px)',
                }}
              >
                {ColumnBodyOptions.rowIndex + 1}
              </div>
              )}
              <div
                style={{
                  fontSize: '14px',
                  lineHeight: '20px',
                  fontWeight: '600',
                }}
              >
                {data[ColumnBodyOptions.field]}
              </div>
            </div>
          </div>
        )}
        field={col.field}
        header={
          <div className="d-flex align-items-center gap-s">
            {col.header}
            <MIcon
              /* size="extra small" */ style={{
                width: '14px',
                height: '20px',
              }}
              icon="info"
            />
          </div>
        }
      />
    );
  });

  return (
    <div>
      <div className="card">
        <DataTable value={products} /*  header={headerContent} */>
          {/*  <Column field="vin" header="Code" /> */}
          {dynamicColumns}
        </DataTable>
      </div>
    </div>
  );
};

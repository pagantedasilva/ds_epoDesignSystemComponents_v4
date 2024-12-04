import { Primary } from '@storybook/addon-docs';
import React, { ReactNode, useEffect, useState } from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { background } from '@storybook/theming';
import { Button } from '@epo/epods-react-components';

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

export const documents = () => {
  interface Columns {
    field: string;
    header: string;
  }

  interface Cars {
    brand: string;
    year: string;
    color: ReactNode;
    vin: string;
  }

  const [products, setProducts] = useState<Cars[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<Columns[]>([]);

  const columns = [
    { field: 'vin', header: 'Attributte Name' },
    { field: 'brand', header: 'Attributte Name' },
    { field: 'year', header: 'Attributte Name' },
    { field: 'color', header: 'Attributte Name' },
  ];

  const dataCars = [
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
    { brand: 'Attributte info', year: 'Attributte info', color: 'Orange', vin: 'Attributte info' },
  ];

  useEffect(() => {
    setProducts(dataCars);
    setSelectedColumns(columns);
  }, []);

  const dynamicColumns = selectedColumns.map((col, i) => {
    return (
      <Column
        style={{
          width: '25%',
        }}
        className="w-300"
        key={col.field}
        body={(data, ColumnBodyOptions) => (
          <div key={col.field}>
            <div className="d-flex justify-content-space-between" style={{ flexDirection: 'column' }}>
              <div>
                {i === selectedColumns.length - 1 ? (
                  <div className="d-flex justify-content-space-between gap-xs">
                    <Button theme="secondary" size="default" iconBefore="picture_as_pdf" className="my-n-s">
                      PDF
                    </Button>
                    <Button theme="tertiary" size="default" iconBefore="arrow_forward" className="my-n-s">
                      HTML
                    </Button>
                  </div>
                ) : (
                  data[ColumnBodyOptions.field]
                )}
              </div>
            </div>
          </div>
        )}
        field={col.field}
        header={<div className="d-flex align-items-center gap-s">{col.header}</div>}
      />
    );
  });

  return <DataTable value={products}>{dynamicColumns}</DataTable>;
};

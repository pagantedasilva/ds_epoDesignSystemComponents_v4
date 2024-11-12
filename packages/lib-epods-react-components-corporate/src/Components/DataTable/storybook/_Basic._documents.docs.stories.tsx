import { Primary } from '@storybook/addon-docs';
import React, { ReactNode, useEffect, useState } from 'react';
import { DataTableCorporate } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { background } from '@storybook/theming';

export default {
  title: 'Information/DataTable/Variants',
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
        className="w-300"
        key={col.field}
        body={(data, ColumnBodyOptions) => (
          <div key={col.field}>
            <div className="d-flex justify-content-space-between" style={{ flexDirection: 'column' }}>
              <div
                style={{
                  fontSize: '14px',
                  lineHeight: '20px',
                  fontWeight: '600',
                }}
              >
                {i === selectedColumns.length - 1 ? (
                  <div className="d-flex justify-content-space-between gap-xs">
                    <div
                      className="d-flex algin-items-center gap-xs"
                      style={{ backgroundColor: '#404955', color: '#FFFFFF', padding: '9px', borderRadius: '4px' }}
                    >
                      <MIcon
                        style={{
                          width: '20px',
                          height: '20px',
                        }}
                        icon="picture_as_pdf"
                      />
                      PDF
                    </div>

                    <div
                      className="d-flex align-items-center gap-xs"
                      style={{ backgroundColor: '#D9DDE3', color: '#21252C', padding: '9px', borderRadius: '4px' }}
                    >
                      <MIcon
                        style={{
                          width: '20px',
                          height: '20px',
                        }}
                        icon="arrow_forward"
                      />
                      HTML
                    </div>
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

  return (
    <div>
      <div className="card">
        <DataTableCorporate value={products}>{dynamicColumns}</DataTableCorporate>
      </div>
    </div>
  );
};

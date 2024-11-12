import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { DataTableCorporate } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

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

export const coverage = () => {
  interface Columns {
    field: string;
    header: string;
  }

  interface Coverage {
    country: string;
    kind: string;
    lang: string;
    fPub: string;
    lPub: string;
    coverage: Number;
  }

  const [products, setProducts] = useState<Coverage[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<Columns[]>([]);

  const columns = [
    { field: 'country', header: 'Attribute name' },
    { field: 'kind', header: '1 - Very Good' },
    { field: 'lang', header: '2 - Good' },
    { field: 'fPub', header: '3 - Neutral' },
    { field: 'lPub', header: '4 - Poor' },
    { field: 'coverage', header: '5 - Very Poor' },
  ];

  const dataCoverage = [
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
    { country: 'AP', kind: 'A', lang: 'English', fPub: '1985-07-04', lPub: '2021-07-04', coverage: 1338 },
  ];

  useEffect(() => {
    setProducts(dataCoverage);
    setSelectedColumns(columns);
  }, []);

  const isDateString = (value: string): boolean => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    return dateRegex.test(value);
  };

  const dynamicColumns = selectedColumns.map((col, i) => (
    <Column
      key={col.field}
      className="w-300"
      bodyStyle={{ backgroundColor: i >= selectedColumns.length - 2 ? '#ECF4E7' : 'transparent' }}
      body={(data) => {
        const value = data[col.field];

        return (
          <div
            style={{
              fontSize: '14px',
              fontWeight: '600',
            }}
          >
            {isDateString(value) ? (
              <div>
                <span>{value}</span>
                <a
                  href="#"
                  style={{ display: 'block', marginTop: '4px', color: '#0073e6', textDecoration: 'underline' }}
                >
                  This is a link
                </a>
              </div>
            ) : (
              value
            )}
          </div>
        );
      }}
      field={col.field}
      header={<div className="d-flex align-items-center gap-s">{col.header}</div>}
    />
  ));

  return (
    <div>
      <div className="card">
        <DataTableCorporate value={products}>{dynamicColumns}</DataTableCorporate>
      </div>
    </div>
  );
};

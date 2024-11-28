import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { useStyletron } from 'styletron-react';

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

interface Coverage {
  country: string;
  kind: string;
  lang: string;
  fPub: string;
  lPub: string;
  coverage: Number;
}

export const coverage = () => {
  const [css] = useStyletron();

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

  const bodyTemplate = () => {
    return (data: Coverage, ColumnBodyOptions: { field: string | number; rowIndex: React.Key | null | undefined }) => {
      return (
        <div>
          {isDateString(data[ColumnBodyOptions.field]) ? (
            <div>
              <span>{data[ColumnBodyOptions.field]}</span>
              <a href="#" style={{ display: 'block', marginTop: '4px', color: '#0073e6', textDecoration: 'underline' }}>
                This is a link
              </a>
            </div>
          ) : (
            data[ColumnBodyOptions.field]
          )}
        </div>
      );
    };
  };

  const isDateString = (value: string): boolean => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    return dateRegex.test(value);
  };

  return (
    <DataTable value={dataCoverage} tableStyle={{ minWidth: '50rem' }}>
      <Column className={css({ width: '16.66%' })} body={bodyTemplate()} field="country" header="Country Code"></Column>
      <Column className={css({ width: '16.66%' })} body={bodyTemplate()} field="kind" header="Kind"></Column>
      <Column className={css({ width: '16.66%' })} body={bodyTemplate()} field="lang" header="Language"></Column>
      <Column
        className={css({ width: '16.66%' })}
        body={bodyTemplate()}
        field="fPub"
        header="First Publication"
      ></Column>
      <Column
        className={css({ width: '16.66%', backgroundColor: '#ECF4E7' })}
        body={bodyTemplate()}
        field="lPub"
        header="Last Publication"
      ></Column>
      <Column
        className={css({ width: '16.66%', backgroundColor: '#ECF4E7' })}
        body={bodyTemplate()}
        field="coverage"
        header="Total Coverage"
      ></Column>
    </DataTable>
  );
};

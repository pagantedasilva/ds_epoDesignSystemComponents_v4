import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { DataTable, Column } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { useStyletron } from 'styletron-react';
import { Tooltip } from '../../Tooltip';
import { Button } from '../../Button';
import { Badge } from '../../Badge';
import { Truncated } from '@epo/epods-react-components/lib/Components/Typography';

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
  const [css] = useStyletron();

  const columns = [
    { field: 'vin', header: 'Code', tooltip: 'This is a text for the tooltip.' },
    { field: 'brand', header: 'Brand' },
    { field: 'year', header: 'Year', tooltip: 'This is a text for the tooltip.' },
    { field: 'color', header: 'Color' },
  ];

  const dataCars = [
    {
      brand: 'VW',
      year: 2012,
      color:
        'Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange Orange',
      vin: 'dsad231ff',
    },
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

  const bodyTemplate = () => {
    return (data, ColumnBodyOptions) => (
      <div key={ColumnBodyOptions.rowIndex}>
        <div>
          <Badge
            theme="dark"
            className="c6s force-square-height-based p-0 d-flex align-items-center justify-content-center"
          >
            <span>{ColumnBodyOptions.rowIndex + 1}</span>
          </Badge>
          <span className="d-block mt-xs">{data[ColumnBodyOptions.field]}</span>
        </div>
      </div>
    );
  };

  const longTextTemplate = () => {
    return (data, ColumnBodyOptions) => (
      <div key={ColumnBodyOptions.rowIndex}>
        <div>
          <Truncated className="mb-0" truncate={2} styles="C5s">
            {data[ColumnBodyOptions.field]}
          </Truncated>
        </div>
      </div>
    );
  };

  const headerTemplate = (header) => {
    return (
      <div className="d-flex align-items-center gap-s">
        {header.header}
        {header.tooltip && (
          <Tooltip content={header.tooltip}>
            <Button theme="minimal" iconBefore="info" size="default" className="mt-n-s mb-n-s" />
          </Tooltip>
        )}
      </div>
    );
  };

  return (
    <DataTable value={dataCars} tableStyle={{ minWidth: '50rem' }}>
      <Column
        body={bodyTemplate()}
        className={css({ width: '25%', backgroundColor: '#F6F7F8' })}
        field="vin"
        header={() => headerTemplate(columns[0])}
      ></Column>
      <Column
        body={longTextTemplate()}
        className={css({ width: '25%' })}
        field="brand"
        header={() => headerTemplate(columns[1])}
      ></Column>
      <Column
        body={longTextTemplate()}
        className={css({ width: '25%' })}
        field="year"
        header={() => headerTemplate(columns[2])}
      ></Column>
      <Column
        body={longTextTemplate()}
        className={css({ width: '25%' })}
        field="color"
        header={() => headerTemplate(columns[3])}
      ></Column>
    </DataTable>
  );
};

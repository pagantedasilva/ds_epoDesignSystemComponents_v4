import React from 'react';
import { ColumnGroup } from 'primereact/columngroup';
import { Row } from 'primereact/row';
import { Column } from '../../Column';
import { sales } from './mockData/exampleData';
import { DataTable } from '..';

export default {
  title: 'Information/DataTable/ColumnGroup',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const HeaderFooter = () => {
  const headerGroup = (
    <ColumnGroup>
      <Row>
        <Column header="Brand" rowSpan={3} />
        <Column header="Sale Rate" colSpan={4} />
      </Row>
      <Row>
        <Column header="Sales" colSpan={2} />
        <Column header="Profits" colSpan={2} />
      </Row>
      <Row>
        <Column header="Last Year" />
        <Column header="This Year" />
        <Column header="Last Year" />
        <Column header="This Year" />
      </Row>
    </ColumnGroup>
  );
  const footerGroup = (
    <ColumnGroup>
      <Row>
        <Column footer="Totals:" colSpan={3} />
        <Column footer="$506,202" />
        <Column footer="$531,020" />
      </Row>
    </ColumnGroup>
  );
  return (
    <div>
      <DataTable value={sales} headerColumnGroup={headerGroup} footerColumnGroup={footerGroup}>
        <Column field="brand" />
        <Column field="lastYearSale" />
        <Column field="thisYearSale" />
        <Column field="lastYearProfit" />
        <Column field="thisYearProfit" />
      </DataTable>
    </div>
  );
};

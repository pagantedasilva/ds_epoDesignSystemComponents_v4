import React from 'react';
import { DataTree, Column, Row, ColumnGroup as ColumnGroupComponent } from '..';
import { brands } from './exampleData';

export default {
  title: 'Information/DataTree/ColumnGroup',
  component: DataTree,
};

export const ColumnGroup = () => {
  const headerGroup = (
    <ColumnGroupComponent>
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
    </ColumnGroupComponent>
  );
  const footerGroup = (
    <ColumnGroupComponent>
      <Row>
        <Column footer="Totals:" colSpan={3} />
        <Column footer="$506,202" />
        <Column footer="$531,020" />
      </Row>
    </ColumnGroupComponent>
  );

  return (
    <DataTree value={brands} headerColumnGroup={headerGroup} footerColumnGroup={footerGroup}>
      <Column field="brand" expander />
      <Column field="lastYearSale" />
      <Column field="thisYearSale" />
      <Column field="lastYearProfit" />
      <Column field="thisYearProfit" />
    </DataTree>
  );
};

import React from 'react';
import { DataTableCorporate } from '..';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column'
import { dataCars, sales } from './mockData/exampleData';
import { ColumnGroup } from 'primereact/columngroup';
import { Row } from 'primereact/row';

export default {
  title: 'Information/DataTable/Groups',
  component: DataTableCorporate,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const ColumnGroups = () => {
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
      <DataTableCorporate value={sales} headerColumnGroup={headerGroup} footerColumnGroup={footerGroup}>
        <Column field="brand" />
        <Column field="lastYearSale" />
        <Column field="thisYearSale" />
        <Column field="lastYearProfit" />
        <Column field="thisYearProfit" />
      </DataTableCorporate>
    </div>
  );
};

export const RowGroups = () => {
  const cars = dataCars;

  const calculateCarTotal = (name: any) => {
    let total = 0;

    if (cars) {
      cars.map((car: any) => {
        if (car.color === name) {
          total++;
        }
      });
    }

    return total;
  };

  const headerTemplate = (data: any) => {
    return (
      <>
        <span
          style={{
            width: '16px',
            height: '16px',
            backgroundColor: data.color,
            marginRight: '8px',
            display: 'inline-block',
            borderRadius: '4px',
            opacity: '0.6',
          }}
        ></span>
        <span>
          <b>{data.color}</b>
        </span>
      </>
    );
  };

  const footerTemplate = (data: any) => {
    return (
      <>
        <td colSpan={3} style={{ textAlign: 'right' }}>
          <b>Total colors</b>
        </td>
        <td>
          <b>{calculateCarTotal(data.color)}</b>
        </td>
      </>
    );
  };

  return (
    <div>
      <div className="card">
        <DataTableCorporate
          value={cars}
          rowGroupMode="subheader"
          groupRowsBy="color"
          showGridlines
          sortMode="single"
          sortField="color"
          sortOrder={1}
          rowGroupHeaderTemplate={headerTemplate}
          rowGroupFooterTemplate={footerTemplate}
        >
          <Column field="color" header="Color"></Column>
          <Column field="brand" header="Name"></Column>
          <Column field="year" header="Year"></Column>
          <Column field="vin" header="Vin"></Column>
        </DataTableCorporate>
      </div>
    </div>
  );
};

export const RowSpanGroups = () => {
  const cars = dataCars;

  const representativeBodyTemplate = (data: any) => {
    return (
      <>
        <span
          style={{
            width: '16px',
            height: '16px',
            backgroundColor: data.color,
            marginRight: '8px',
            display: 'inline-block',
            borderRadius: '4px',
            opacity: '0.6',
          }}
        ></span>
        <span>{data.color}</span>
      </>
    );
  };

  return (
    <div className="card">
      <DataTableCorporate
        value={cars}
        rowGroupMode="rowspan"
        groupRowsBy="color"
        showGridlines
        sortMode="single"
        sortField="color"
        sortOrder={1}
      >
        <Column
          header="#"
          headerStyle={{ width: '3em' }}
          body={(_data: any, props: any) => props.rowIndex + 1}
        ></Column>
        <Column field="color" header="Color" body={representativeBodyTemplate}></Column>
        <Column field="brand" header="Name"></Column>
        <Column field="year" header="Year"></Column>
        <Column field="vin" header="Vin"></Column>
      </DataTableCorporate>
    </div>
  );
};

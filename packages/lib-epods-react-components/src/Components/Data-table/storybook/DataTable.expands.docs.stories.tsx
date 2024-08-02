import React, { useRef, useEffect, useState } from 'react';
import { Column } from '../../Column';
import { dataCars, data, leads, sales, scrollData } from '../exampleData';
import { DataTable } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Information/DataTable/Expands',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const RowGroupsExpand = (props: any) => {
  const cars = dataCars;

  const [expandedRowGroups, setExpandedRowGroups] = useState([]);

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

  const onRowGroupExpand = (_event: any) => {};

  const onRowGroupCollapse = (_event: any) => {};

  return (
    <div className="card">
      <DataTable
        value={cars}
        rowGroupMode="subheader"
        groupField="color"
        bordered
        sortMode="single"
        sortField="color"
        sortOrder={1}
        expandableRowGroups
        expandedRows={expandedRowGroups}
        onRowToggle={(e: any) => setExpandedRowGroups(e.data)}
        onRowExpand={onRowGroupExpand}
        onRowCollapse={onRowGroupCollapse}
        rowGroupHeaderTemplate={headerTemplate}
        rowGroupFooterTemplate={footerTemplate}
      >
        <Column field="color" header="Color"></Column>
        <Column field="brand" header="Name"></Column>
        <Column field="year" header="Year"></Column>
        <Column field="vin" header="Vin"></Column>
      </DataTable>
    </div>
  );
};

export const Expand = () => {
  const [expandedRows, setExpandedRows] = useState();
  const expandHandler = (e: any) => {
    setExpandedRows(e.data);
  };

  const rowExpansionTemplate = () => {
    return (
      <div style={{ margin: 'var(--epods--space-inset-xs)' }}>
        <PlaceholderComponent />
      </div>
    );
  };

  return (
    <DataTable
      value={dataCars}
      expandedRows={expandedRows}
      onRowToggle={(e: any) => expandHandler(e)}
      rowExpansionTemplate={rowExpansionTemplate}
      dataKey="vin"
    >
      <Column expander={true} style={{ width: '3em' }} />
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" />
      <Column field="color" header="Color" />
    </DataTable>
  );
};

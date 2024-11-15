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

export const headlines = () => {
  interface Columns {
    field: string;
    header: string;
  }

  interface Data {
    vin: string;
    name: string;
    cost: string;
    headline?: string;
  }

  const [products, setProducts] = useState<Data[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<Columns[]>([]);

  const columns = [
    { field: 'vin', header: 'Code' },
    { field: 'name', header: 'Name of fee' },
    { field: 'cost', header: 'EUR' },
  ];

  const dataAttributes = [
    { vin: '000', name: 'Attribute info as Headline 3', cost: '10,00', headline: 'h3' },
    { vin: '000', name: 'Attribute info as hedaline 4', cost: '10,00', headline: 'h4' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info as hedaline 4', cost: '10,00', headline: 'h4' },
    { vin: '000', name: 'Attribute info as hedaline 5', cost: '10,00', headline: 'h5' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info as hedaline 4', cost: '10,00', headline: 'h4' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
    { vin: '000', name: 'Attribute info', cost: '10,00' },
  ];

  useEffect(() => {
    setProducts(dataAttributes);
    setSelectedColumns(columns);
  }, []);

  const dynamicColumns = selectedColumns.map((col, i) => (
    <Column
      key={col.field}
      className="w-300"
      body={(data) => {
        if (data.headline && col.field === 'name') {
          const Tag = data.headline as keyof JSX.IntrinsicElements;
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', margin: '0px' }}
            >
              <Tag
                style={{ margin: '0px' }}
              >
                {data.name}
              </Tag>
            </div>
          );
        }

        if (data.headline && col.field !== 'name') {
          return null;
        }

        return (
          <div>
            <div className="d-flex justify-content-space-between" style={{ flexDirection: 'column' }}>
              <div
                style={{
                  fontSize: '14px',
                  lineHeight: '20px',
                  fontWeight: '600',
                }}
              >
                {data[col.field]}
              </div>
            </div>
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
        <DataTable value={products}>{dynamicColumns}</DataTable>
      </div>
    </div>
  );
};

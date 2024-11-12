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

export const sentiment = () => {
  interface Columns {
    field: string;
    header: string;
  }

  interface Sentiments {
    name: string;
    vGood?:boolean;
    good?:boolean;
    neutral:boolean;
    poor:boolean;
    vPoor:boolean;
  }

  const [products, setProducts] = useState<Sentiments []>([]);
  const [selectedColumns, setSelectedColumns] = useState<Columns[]>([]);

  const columns = [
    { field: 'name', header: 'Attribute name' },
    { field: 'vGood', header: '1 - Very Good' },
    { field: 'good', header: '2 - Good' },
    { field: 'neutral', header: '3 - Neutral' },
    { field: 'poor', header: '4 - Poor' },
    { field: 'vPoor', header: '5 - Very Poor' },
  ];

  const dataSentiments = [
    {name:'Attribute info', vGood:true, good:false, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
    {name:'Attribute info', vGood:true, good:true, neutral:true, poor:true,vPoor:true },
  ];

  useEffect(() => {
    setProducts(dataSentiments);
    setSelectedColumns(columns);
  }, []);

  const dynamicColumns = selectedColumns.map((col, i) => (
    <Column
      key={col.field}
      //className="w-300"
      body={(data) => {
        if (typeof data[col.field] === 'boolean') {
          return (
            <div className="d-flex justify-content-center align-items-center">
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: data[col.field] ? '#D9DDE3' : 'red',
                }}
              ></div>
            </div>
          );
        }
  
        return (
          <div style={{ fontSize: '14px', fontWeight: '600' }}>
            {data[col.field]}
          </div>
        );
      }}
      field={col.field}
      header={
        <div className="d-flex align-items-center gap-s">
          {col.header}
        </div>
      }
    />
  ));
  
  return (
    <div>
      <div className="card">
        <DataTableCorporate value={products} >
          {dynamicColumns}
        </DataTableCorporate>
      </div>
    </div>
  );
};

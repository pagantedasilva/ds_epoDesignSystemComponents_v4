import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { DataTable } from '..';
import { playgroundStyles } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Column } from '@epo/epods-react-components/lib/Components/Column';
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

interface Sentiments {
  name: string;
  vGood?: boolean;
  good?: boolean;
  neutral: boolean;
  poor: boolean;
  vPoor: boolean;
}

export const sentiment = () => {
  const [css] = useStyletron();

  const dataSentiments = [
    { name: 'Attribute info', vGood: true, good: false, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
    { name: 'Attribute info', vGood: true, good: true, neutral: true, poor: true, vPoor: true },
  ];

  const bodyTemplate = () => {
    return (
      data: Sentiments,
      ColumnBodyOptions: { field: string | number; rowIndex: React.Key | null | undefined }
    ) => {
      if (typeof data[ColumnBodyOptions.field] === 'boolean') {
        return (
          <div key={ColumnBodyOptions.rowIndex} className="d-flex align-items-center">
            <div
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: data[ColumnBodyOptions.field] ? '#D9DDE3' : 'red',
              }}
            ></div>
          </div>
        );
      }
      return <div /* style={{ fontSize: '14px', fontWeight: '600' }} */>{data[ColumnBodyOptions.field]}</div>;
    };
  };

  return (
    <DataTable value={dataSentiments} tableStyle={{ minWidth: '50rem' }}>
      <Column body={bodyTemplate()} field="name" header="Attribute name"></Column>
      <Column body={bodyTemplate()} field="vGood" header="1 - Very Good"></Column>
      <Column body={bodyTemplate()} field="good" header="2 - Good"></Column>
      <Column body={bodyTemplate()} field="neutral" header="3 - Neutral"></Column>
      <Column body={bodyTemplate()} field="poor" header="4 - Poor"></Column>
      <Column body={bodyTemplate()} field="vPoor" header="5 - Very Poor"></Column>
    </DataTable>
  );
};

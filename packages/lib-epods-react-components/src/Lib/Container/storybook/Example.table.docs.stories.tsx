import React, { useEffect, useState } from 'react';
import { Column } from '../../../Components/Column';
import { useStyletron } from '../../../Themes';
import { DataTable } from '../../../Components/Data-table';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Select } from '../../../Components/Select';

import { Container } from '../';
import { ButtonGroup } from '../../../Components/Button-group';
import { Button } from '../../../Components/Button';

export default {
  title: 'Utils/Container/Examples',
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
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

export const Table = () => {
  const [products, setProducts] = useState<any>([]);
  const [vars, setVars] = useState({});
  const [cssValues, setCSS] = useState("");
  const [widthValue, setWidthValue] = useState(1300);

  const [css] = useStyletron();

  const dataCars = [
    { brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff', extra: 'dsad231ff' },
    { brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345', extra: 'gwregre345' },
    { brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr', extra: 'h354htr' },
    { brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh', extra: 'j6w54qgh' },
    { brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34', extra: 'hrtwy34' },
    { brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj', extra: 'jejtyj' },
    { brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr', extra: 'g43gr' },
    { brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34', extra: 'greg34' },
    { brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5', extra: 'h54hw5' },
    { brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s', extra: '245t2s' },
  ];

  useEffect(() => {
    setProducts(dataCars);
  }, []);

  const definition = [
    {
      size: '0',
      values: ['25%', '25%', '25%', '25%', '0'],
    },
    {
      size: '600',
      values: ['15%', '25%', '15%', '25%', 'none'],
    },
    {
      size: '1200',
      values: ['15%', '15%', '15%', '15%', 'none'],
    },
  ];

  return (
    <div style={{width: widthValue+'px'}}>
    <ButtonGroup 
    theme="secondary"
    className="mb-m mx-auto w-fitcontent"
    onClick={(data, index) => {
      switch (index) {
        case 0:
          setWidthValue(400)
          break;
        case 1:
          setWidthValue(800)
          break;
        case 2:
          setWidthValue(1300)
          break;        
        default:
          break;
      }}}>
      <Button>Small</Button>
      <Button>Medium</Button>
      <Button>Large</Button>
    </ButtonGroup>
      <Container
        definition={definition}
        refreshRate={50}
        onChange={(_vars: any, _width: any, _height: any, _css: any) => {
          setVars(_vars);
          let formattedString = '{\n';
          for (const [key, value] of Object.entries(_css)) {
            formattedString += `   ${key}: ${value};\n`;
          }
          formattedString += '}';
          setCSS(formattedString);
        }}
      >
        <DataTable
          value={products}
        >
          <Column field="vin" header="Code" className={css({width: "var(--epods--cnt-1)"})} />
          <Column field="brand" header="Brand" className={css({width: "var(--epods--cnt-2)"})} />
          <Column field="year" header="Year" className={css({width: "var(--epods--cnt-3)"})} />
          <Column field="color" header="Color" className={css({width: "var(--epods--cnt-4)"})} />
          {vars[4] != '0' && <Column field="extra" header="Extra" className={css({width: "var(--epods--cnt-5)"})} />}
        </DataTable>
      </Container>
      <pre className="mt-m w-100 bg-overlays text-inverted p-m rounded">
        <code>
          {cssValues}
        </code>
      </pre>
    </div>
  );
};
import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '..';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Dropdown } from '../../Dropdown';
import { dataCars, data, leads, sales, scrollData } from '../exampleData';
import { useStyletron } from '../../../Themes';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, DocsStory, SourceContainer } from '@storybook/addon-docs/blocks';
import { Container } from '../../../Lib/Container';
import { TParagraph } from '../../Typography';

export default {
  title: 'Information/DataTable/Beharvious/ColumnsResize',
  component: DataTable,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
	const [css] = useStyletron();

	const dataCars = [
		{ brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
		...
		{ brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
		{ brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
	];

	const [size, setSize] = React.useState<{ width?: any, height?: any }>({ height: 350 });

	return (
		<Container 
			refreshRate={500} 
			className={
				css({ height: '380px', width: '650px', overflow: 'hidden' }) 
				+ " resizable border rounder border-dashed p-m"
			}
			onChange={(_vars: any, _width: any, _height: any) => {
				setSize({ width: _width, height: _height });
			}}>
			<DataTable
				value={dataCars}
				resizableColumns={true}
				columnResizeMode="expand"
				scrollable
				scrollHeight={size?.height ? size?.height - 50 + "px" : "100%"}
				className="width-auto"
				tableStyle={{ width: '580px' }} >
				<Column field="vin" header="Vin" style={{ width: '80px' }} />
				<Column field="year" header="Year" style={{ width: '100px' }} />
				<Column field="brand" header="Brand" style={{ width: '200px' }} />
				<Column field="color" header="Color" style={{ width: '200px' }} className="no-resizable" />
			</DataTable>
		</Container>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const [css] = useStyletron();

  const dataCars = [
    { brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
    { brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
    { brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
    { brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
    { brand: 'Mercedes Mercedes Mercedes Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
    { brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' },
    { brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' },
    { brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
    { brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
    { brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
  ];

  const [size, setSize] = React.useState<{ width?: any; height?: any }>({ height: 350 });
  const [size2, setSize2] = React.useState<{ width?: any; height?: any }>({ height: 350 });

  const brandBody = (value) => {
    return (
      <TParagraph truncate={1} className="m-0 d-block">
        {value.brand}
      </TParagraph>
    );
  };

  return (
    <>
      <Container
        refreshRate={500}
        className={
          css({ height: '380px', width: '650px', overflow: 'hidden' }) + ' resizable border rounder border-dashed p-m'
        }
        onChange={(_vars: any, _width: any, _height: any) => {
          setSize({ width: _width, height: _height });
        }}
      >
        <DataTable
          value={dataCars}
          resizableColumns={true}
          columnResizeMode="expand"
          scrollable
          scrollHeight={size?.height ? size?.height - 50 + 'px' : '100%'}
          className="width-auto"
          tableStyle={{ width: '580px' }}
        >
          <Column field="vin" header="Vin" style={{ width: '80px' }} />
          <Column field="year" header="Year" style={{ width: '100px' }} />
          <Column field="brand" header="Brand" style={{ width: '200px' }} body={brandBody} />
          <Column field="color" header="Color" style={{ width: '200px' }} className="no-resizable" />
        </DataTable>
      </Container>
      <br />

      <Container
        refreshRate={500}
        className={
          css({ height: '380px', width: '650px', overflow: 'hidden' }) + ' resizable border rounder border-dashed p-m'
        }
        onChange={(_vars: any, _width: any, _height: any) => {
          setSize2({ width: _width, height: _height });
        }}
      >
        <DataTable
          value={dataCars}
          resizableColumns={true}
          columnResizeMode="expand"
          scrollable
          scrollHeight={size2?.height ? size2?.height - 50 + 'px' : '100%'}
          className="width-auto"
          // tableStyle={{ width: '580px' }}
        >
          <Column field="vin" header="Vin" style={{ width: '80px' }} />
          <Column field="year" header="Year" style={{ width: '100px' }} />
          <Column field="brand" header="Brand" style={{ width: 'auto' }} body={brandBody} />
          <Column field="color" header="Color" style={{ width: '200px' }} className="no-resizable" />
        </DataTable>
      </Container>
    </>
  );
};

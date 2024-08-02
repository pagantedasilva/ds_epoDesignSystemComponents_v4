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
import {
  Title,
  Subtitle,
  Description,
  Primary,
  ArgsTable,
  Stories,
  Wrapper,
  Story,
  PRIMARY_STORY,
  DocsStory,
  SourceContainer,
} from '@storybook/addon-docs/blocks';

import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { BaseProvider, Theme } from '../../../Themes';
import { ThemeSwitcher } from '../../../../.storybook/ThemeSwitcher';
const engine = new Styletron({ prefix: 'epo-gsb-' });

export default {
  title: 'Information/DataTable/Selection/Basic',
  component: DataTable,
  /* decorators: [
		(Story) => {
			const [css, theme] = useStyletron();
			return (
				<StyletronProvider value={engine} style={{ height: '100%' }}>
					<BaseProvider theme={Theme} style={{ height: '100%' }}>
						...
					</BaseProvider>
				</StyletronProvider>
			)
		},
	], */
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
	const [selectedCar1, setSelectedCar1] = useState(null);

	const dataCars = [
		{ brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
		{ brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
		{ brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
		{ brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
		{ brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
		{ brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' },
		{ brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' },
		{ brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
		{ brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
		{ brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
	];

	const displaySelection = (data: any) => {
		if (!data || data.length === 0) {
			return <div style={{ textAlign: 'left' }}>No Selection</div>;
		} else {
			if (data instanceof Array)
				return (
					<ul style={{ textAlign: 'left', margin: 0 }}>
						{data.map((car, _i) => (
							<li key={car.vin}>{car.vin + ' - ' + car.year + ' - ' + car.brand + ' - ' + car.color}</li>
						))}
					</ul>
				);
			else
				return (
					<div style={{ textAlign: 'left' }}>
						Selected Car: {data.vin + ' - ' + data.year + ' - ' + data.brand + ' - ' + data.color}
					</div>
				);
		}
	};

	return (
		<div>
			<DataTable
				value={dataCars}
				selectionMode="single"
				footer={displaySelection(selectedCar1)}
				selection={selectedCar1}
				onSelectionChange={(e: any) => setSelectedCar1(e.value)}
				onRowClick={(e: any) => console.log({ ...e.originalEvent.target })}
			>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" />
				<Column field="color" header="Color" />
			</DataTable>
		</div>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const [selectedCar1, setSelectedCar1] = useState(null);

  const dataCars = [
    { brand: 'VW', year: 2012, color: 'Orange', vin: 'dsad231ff' },
    { brand: 'Audi', year: 2011, color: 'Black', vin: 'gwregre345' },
    { brand: 'Renault', year: 2005, color: 'Gray', vin: 'h354htr' },
    { brand: 'BMW', year: 2003, color: 'Blue', vin: 'j6w54qgh' },
    { brand: 'Mercedes', year: 1995, color: 'Orange', vin: 'hrtwy34' },
    { brand: 'Volvo', year: 2005, color: 'Black', vin: 'jejtyj' },
    { brand: 'Honda', year: 2012, color: 'Yellow', vin: 'g43gr' },
    { brand: 'Jaguar', year: 2013, color: 'Orange', vin: 'greg34' },
    { brand: 'Ford', year: 2000, color: 'Black', vin: 'h54hw5' },
    { brand: 'Fiat', year: 2013, color: 'Red', vin: '245t2s' },
  ];

  const displaySelection = (data: any) => {
    if (!data || data.length === 0) {
      return <div style={{ textAlign: 'left' }}>No Selection</div>;
    } else {
      if (data instanceof Array)
        return (
          <ul style={{ textAlign: 'left', margin: 0 }}>
            {data.map((car, _i) => (
              <li key={car.vin}>{car.vin + ' - ' + car.year + ' - ' + car.brand + ' - ' + car.color}</li>
            ))}
          </ul>
        );
      else
        return (
          <div style={{ textAlign: 'left' }}>
            Selected Car: {data.vin + ' - ' + data.year + ' - ' + data.brand + ' - ' + data.color}
          </div>
        );
    }
  };

  return (
    <div>
      <DataTable
        value={dataCars}
        selectionMode="single"
        footer={displaySelection(selectedCar1)}
        selection={selectedCar1}
        onSelectionChange={(e: any) => setSelectedCar1(e.value)}
        onRowClick={(e: any) => console.log({ ...e.originalEvent.target })}
      >
        <Column field="vin" header="Vin" />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTable>
    </div>
  );
};

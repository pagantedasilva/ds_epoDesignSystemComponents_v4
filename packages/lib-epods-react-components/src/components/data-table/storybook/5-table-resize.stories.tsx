import React, { useState, useEffect, useRef } from 'react';
import { storiesOf } from '@storybook/react';
import { DataTable, Button, Input, Dropdown } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-table-' });
import { State, Store } from '@sambego/storybook-state';
import { Column } from 'primereact/column';

export default {
	title: 'DataTable',
	component: DataTable,
};

const DataTableColResizeDemo = (props: any) => {
    
        return (
            <div style={{width: '500px'}}>
                <DataTable value={props.value} resizableColumns={true} columnResizeMode="fit">
                    <Column field="vin" header="Vin" style={{width:'20%'}}/>
                    <Column field="year" header="Year" style={{width:'40%'}}/>
                    <Column field="brand" header="Brand" style={{width:'20%'}}/>
                    <Column field="color" header="Color" style={{width:'20%'}}/>
                </DataTable>
            </div>
        );
    }

const data = [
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

storiesOf('DataTable', module)
	.addParameters({
		info: { disable: false, propTables: [DataTable], inline: false },
	})
	.add('DataTable resize columns', () => <DataTableColResizeDemo value={data} />);

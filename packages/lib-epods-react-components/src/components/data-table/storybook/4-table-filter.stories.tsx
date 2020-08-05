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

const DataTableFilterDemo = (props: any) => {
    const [cars, setCars] = useState([]);
    const [globalFilter, setGlobalFilter] = useState<any>(null);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [selectedColors, setSelectedColors] = useState(null);

    const brands = [
        {label: 'Audi', value: 'Audi'},
        {label: 'BMW', value: 'BMW'},
        {label: 'Fiat', value: 'Fiat'},
        {label: 'Honda', value: 'Honda'},
        {label: 'Jaguar', value: 'Jaguar'},
        {label: 'Mercedes', value: 'Mercedes'},
        {label: 'Renault', value: 'Renault'},
        {label: 'VW', value: 'VW'},
        {label: 'Volvo', value: 'Volvo'}
    ];

    const colors = [
        {label: 'White', value: 'White'},
        {label: 'Green', value: 'Green'},
        {label: 'Silver', value: 'Silver'},
        {label: 'Black', value: 'Black'},
        {label: 'Red', value: 'Red'},
        {label: 'Maroon', value: 'Maroon'},
        {label: 'Brown', value: 'Brown'},
        {label: 'Orange', value: 'Orange'},
        {label: 'Blue', value: 'Blue'}
    ];

    let dt = useRef<any>(null);

    useEffect(() => {
		setCars(props.value);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

    const onBrandChange = (event: any) => {
        dt.current.filter(event.value, 'brand', 'equals');
        setSelectedBrand(event.value);
    };

    const onColorChange = (event: any) => {
        dt.current.filter(event.value, 'color', 'in');
        setSelectedColors(event.value);
    };

    const header = (
        <div style={{'textAlign':'left'}}>
            <i className="pi pi-search" style={{margin:'4px 4px 0 0'}}></i>
            <Input  placeholder="Global Search" /> {/* type="search" val={(e) => setGlobalFilter((e.target as HTMLInputElement).value)} */}
        </div>
    );

    const brandFilter = <Dropdown  placeholder="Select a Brand" value={selectedBrand} options={brands} />; // onChange={onBrandChange}  />;
    const colorFilter = <Dropdown  placeholder="Select Colors" value={selectedColors} options={colors} />; // onChange={onColorChange} />;

    return (
        <div>
            <DataTable ref={dt} value={cars} paginator={true} rows={10} header={header}
                globalFilter={globalFilter} emptyMessage="No records found">
                <Column field="vin" header="Vin" filter={true} filterPlaceholder="Vin starts with"/>
                <Column field="year" header="Year" filter={true} filterPlaceholder="Year contains" filterMatchMode="contains" />
                <Column field="brand" header="Brand" filter={true} filterElement={brandFilter} />
                <Column field="color" header="Color" filter={true} filterElement={colorFilter} />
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


// globalFilter={this.state.globalFilter}

storiesOf('DataTable', module)
	.addParameters({
		info: { disable: false, propTables: [DataTable], inline: false },
	})
	.add('DataTable filter', () => (
		<StyletronProvider value={engine}>
						<>
						<DataTableFilterDemo value={data}>
						</DataTableFilterDemo>
						</>
		</StyletronProvider>
	));

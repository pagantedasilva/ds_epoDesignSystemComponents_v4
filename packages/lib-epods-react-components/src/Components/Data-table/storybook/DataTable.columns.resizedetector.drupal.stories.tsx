import React, { useEffect, useState } from 'react';
import { Column } from '../../Column';
import { useStyletron } from '../../../Themes';
import { DataTable, DataTableProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Dropdown } from '../../Dropdown';
import { Container } from '../../../Lib/ContainerQuery';

export default {
	title: 'Information/DataTable/TableLayout',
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
	
	return (
		<div style={{ width: '500px' }}>
			<DataTable value={dataCars} resizableColumns={true} columnResizeMode="fit">
				<Column field="vin" header="Vin" style={{ width: '20%' }} />
				<Column field="year" header="Year" style={{ width: '40%' }} />
				<Column field="brand" header="Brand" style={{ width: '20%' }} />
				<Column field="color" header="Color" className={css({ width: 'auto !important' })} />
			</DataTable>
		</div>
	);
};`
			},
		},
	},
};

export const Example = () => {
	const [products, setProducts] = useState([]);
	const [selectedColumns, setSelectedColumns] = React.useState([]);
	const [vars, setVars] = useState({})

	const columns = [
		{ field: 'brand', header: 'Brand' },
		{ field: 'year', header: 'Year' },
		{ field: 'color', header: 'Color' },
		{ field: 'extra', header: 'Extra' },
	];

	const initialColumns = [
		{ field: 'brand', header: 'Brand' },
		{ field: 'year', header: 'Year' },
		{ field: 'color', header: 'Color' },
		{ field: 'extra', header: 'Extra' },
	];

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
	const [css] = useStyletron();

	const onColumnToggle = (event: any) => {
		const selectedColumns = event.value;
		const orderedSelectedColumns =
			columns &&
			columns.filter((col: any) =>
				selectedColumns.some((sCol: any) => {
					return sCol.id === col.field;
				}),
			);

		setSelectedColumns(orderedSelectedColumns);
	};

	const headerContent = (
		<div className={'p-m'}>
			<div className={'border-bottom border-light'}>
				<div className={'p-s ml-auto ' + css({ width: '320px' })}>
					<Dropdown
						size="compact"
						icon="search"
						preset='multi'
						onChange={(e: any) => onColumnToggle(e)}
						value={selectedColumns?.map(value => {
							return { id: value.field, label: value.header };
						})}
						options={columns?.map(value => {
							return { id: value.field, label: value.header };
						})}
					/>
				</div>
			</div>
		</div>
	);


	useEffect(() => {
		setProducts(dataCars)
		setSelectedColumns(initialColumns)
	}, []); // eslint-disable-line react-hooks/exhaustive-deps


	const dynamicColumns = selectedColumns.map((col, i) => {
		let _display = vars[i + 1] == '0' ? 'd-none' : ''
		return <Column key={col.field} field={col.field} header={col.header} className={"cnt-" + (i + 2) + " " + _display} />;
	});


	return (
		<div>
			<Container className="card resizable border border-light p-m" onChange={(_vars: any) => { setVars(_vars) }}>
				<DataTable value={products} header={headerContent} /* className={css({ width: "100%", tableLayout: "auto !important" })} */>
					<Column field="vin" header="Code" className="cnt-1" />
					{dynamicColumns}
				</DataTable>
			</Container>
		</div>
	);
}

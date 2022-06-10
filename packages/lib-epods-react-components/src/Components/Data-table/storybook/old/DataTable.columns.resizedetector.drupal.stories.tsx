import React, { useEffect, useState } from 'react';
import { Column } from '../../../Column';
import { useStyletron } from '../../../../Themes';
import { DataTable, DataTableProps } from '../..';
import { playgroundStyles } from '../../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Dropdown } from '../../../Dropdown';
import { Container } from '../../../../Lib/Container';
import { UncontrolledPopover } from '../../../Popover/view';
import { ArrowDirection, FocusManager } from '../../../../Lib/FocusManager';
import { List, BasicItem, SplitItem, SubListItem } from '../../../List';
import { Checkbox } from '../../../Checkbox';
import { Card } from '../../../Card';
import { Button } from '../../../Button';
import { Panel, StatefulPanel } from '../../../Panel';
import { Popover, StatefulPopover } from '../../../Popover';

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
					const [products, setProducts] = useState([]);
					const [selectedColumns, setSelectedColumns] = React.useState([]);
					const [vars, setVars] = useState({})
					const [size, setSize] = useState(0)
					const [expandedRows, setExpandedRows] = useState();
				
				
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
								<div className={'p-s ml-auto ' + css({ width: '42px' })}>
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
						let _newIndex = size < 600 ? i + 2 : i + 1
						let _display = vars[_newIndex] == '0' ? 'd-none' : ''
						return <Column key={col.field} field={col.field} header={col.header} className={"cnt-" + [_newIndex + 1] + " " + _display} />;
					});
				
				
					const expandHandler = (e: any) => {
						setExpandedRows(e.data);
					};
				
					const rowExpansionTemplate = (data: any) => {
						return (
							<div style={{ margin: 'var(--epods--space-inset-xs)' }}>
								<b>Color:</b> {data.color} <br />
								<b>Extra:</b> {data.extra}
							</div>
						);
					};
				
					const definition = [
						{
							size: '0',
							values: ['18px', '32%', '32%', '32%', '0', '0']
						},
						{
							size: '600',
							values: ['15%', '25%', '15%', '25%', 'none']
						},
						{
							size: '900',
							values: ['15%', '15%', '15%', '15%', 'none']
						},
					]
				
				
					return (
						<div>
							<Container definition={definition} className="card resizable border border-light p-m"
								onChange={(_vars: any, _size: any) => {
									setVars(_vars);
									setSize(_size)
									if (size >= 600) {
										setExpandedRows(null)
									}
								}}>
								<DataTable value={products} /* header={headerContent} */
									expandedRows={expandedRows}
									onRowToggle={(e: any) => expandHandler(e)}
									rowExpansionTemplate={rowExpansionTemplate} >
									{size < 600 && <Column expander={true} className="cnt-1 p-s text-center" />}
									<Column field="vin" header="Code" className={size < 600 ? "cnt-2" : "cnt-1"} />
									{dynamicColumns}
								</DataTable>
							</Container>
						</div>
					);
				}`
			},
		},
	},
};

export const Example = () => {
	const [products, setProducts] = useState([]);
	const [selectedColumns, setSelectedColumns] = useState([]);
	const [vars, setVars] = useState({})
	const [size, setSize] = useState(0)
	const [expandedRows, setExpandedRows] = useState();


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
				<div className={'p-s ml-auto ' + css({ width: '42px' })}>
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
		let _newIndex = size < 600 ? i + 2 : i + 1
		let _display = vars[_newIndex] == '0' ? 'd-none' : ''
		return <Column key={col.field} field={col.field} header={col.header} className={"cnt-" + [_newIndex + 1] + " " + _display} />;
	});


	const expandHandler = (e: any) => {
		setExpandedRows(e.data);
	};

	const rowExpansionTemplate = (data: any) => {
		return (
			<div style={{ margin: 'var(--epods--space-inset-xs)' }}>
				<b>Color:</b> {data.color} <br />
				<b>Extra:</b> {data.extra}
			</div>
		);
	};

	const definition = [
		{
			size: '0',
			values: ['18px', '32%', '32%', '32%', '0', '0']
		},
		{
			size: '600',
			values: ['15%', '25%', '15%', '25%', 'none']
		},
		{
			size: '900',
			values: ['15%', '15%', '15%', '15%', 'none']
		},
	]


	return (
		<div>
			<Container definition={definition} className="card resizable border border-light p-m"
				onChange={(_vars: any, _size: any) => {
					setVars(_vars);
					setSize(_size)
					if (size >= 600) {
						setExpandedRows(null)
					}
				}}>
				<DataTable value={products} /* header={headerContent} */
					expandedRows={expandedRows}
					onRowToggle={(e: any) => expandHandler(e)}
					rowExpansionTemplate={rowExpansionTemplate} >
					{size < 600 && <Column expander={true} className="cnt-1 p-s text-center" />}
					<Column field="vin" header="Code" className={size < 600 ? "cnt-2" : "cnt-1"} />
					{dynamicColumns}
				</DataTable>
			</Container>
		</div>
	);
}

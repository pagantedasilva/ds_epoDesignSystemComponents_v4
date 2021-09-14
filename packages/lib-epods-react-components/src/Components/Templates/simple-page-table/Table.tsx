import React, { useState, useEffect } from 'react';
import { Checkbox } from '../../Checkbox';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { DataTable } from '../../Data-table';
import { StatefulPopover } from '../../Popover';
import { styled } from 'styletron-react';

const dataCars = [
	{
		brand: 'VW',
		year: 2012,
		color: 'Orange',
		vin: 'dsad231ff',
	},
	{
		brand: 'Audi',
		year: 2011,
		color: 'Black',
		vin: 'gwregre345',
	},
	{
		brand: 'Renault',
		year: 2005,
		color: 'Gray',
		vin: 'h354htr',
	},
	{
		brand: 'BMW',
		year: 2003,
		color: 'Blue',
		vin: 'j6w54qgh',
	},
	{
		brand: 'Mercedes',
		year: 1995,
		color: 'Orange',
		vin: 'hrtwy34',
	},
	{
		brand: 'Volvo',
		year: 2005,
		color: 'Black',
		vin: 'jejtyj',
	},
	{
		brand: 'Honda',
		year: 2012,
		color: 'Yellow',
		vin: 'g43gr',
	},
	{
		brand: 'Jaguar',
		year: 2013,
		color: 'Orange',
		vin: 'greg34',
	},
	{
		brand: 'Ford',
		year: 2000,
		color: 'Black',
		vin: 'h54hw5',
	},
	{
		brand: 'Fiat',
		year: 2013,
		color: 'Red',
		vin: '245t2s',
	},
];

const ActionTemplate = (props: any) => {
	const { rowData, column } = props;
	const [isExpanded, setExpanded] = useState(false);
	const [checkboxes, setCheckboxes] = useState([]);

	const handleClick = (_e: any) => {
		setExpanded(!isExpanded);
	};

	const Container = styled('div', {
		borderRadius: 'var(--epods--border-radius)',
		marginTop: 'var(--epods--space-inset-s)',
		position: 'absolute',
		right: 'var(--epods--space-inset-xs)',
		textAlign: 'left',
		width: '25rem',
		zIndex: 9,
	});

	const handleoptions = (e: any, index: number) => {
		const tmp: any[] = [...checkboxes];
		tmp[index] = e.target.checked;
		setCheckboxes(tmp as []);
	};

	return (
		<div style={{ position: 'relative' }}>
			<Button
				iconBefore="more_vert"
				isSelected={isExpanded}
				theme="tertiary"
				size="compact"
				onClick={(e: any) => handleClick(e)}
			></Button>
			<Container>
				<StatefulPopover expanded={isExpanded}>
					<div>
						<Checkbox checked={checkboxes[0] || false} onChange={(e: any) => handleoptions(e, 0)}>
							Checkbox
						</Checkbox>
						<Checkbox checked={checkboxes[1] || false} onChange={(e: any) => handleoptions(e, 1)}>
							Checkbox
						</Checkbox>
						<Checkbox checked={checkboxes[2] || false} onChange={(e: any) => handleoptions(e, 2)}>
							Checkbox
						</Checkbox>
						<Checkbox checked={checkboxes[3] || false} onChange={(e: any) => handleoptions(e, 3)}>
							Checkbox
						</Checkbox>
					</div>
				</StatefulPopover>
			</Container>
		</div>
	);
};

export const Table = () => {
	const [cars, setCars] = useState([]);
	const [selectedCars3, setSelectedCars3] = useState(null);

	const colorTemplate = (rowData: any, _column: any) => {
		return <span style={{ color: rowData['color'] }}>{rowData['color']}</span>;
	};

	const actionTemplate = (_rowData: any, _column: any) => {
		return <ActionTemplate rowData={_rowData} column={_column} />;
	};

	useEffect(() => {
		setCars(dataCars as []);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const carCount = cars ? cars.length : 0;
	const header = (
		<div className="p-clearfix epo-flex epo-flex-justify-between epo-flex-align-items-center">
			<div>
				<h2>List of items</h2>
			</div>
			<div>
				<Button iconBefore="mode_edit" size="compact"></Button>
			</div>
		</div>
	);

	return (
		<div>
			<DataTable
				value={cars}
				header={header}
				greyHeader
				selection={selectedCars3}
				onSelectionChange={(e: any) => setSelectedCars3(e.value)}
			>
				<Column selectionMode="multiple" style={{ width: '3em' }} />
				<Column field="vin" header="Id" />
				<Column field="year" header="Year" />
				<Column field="color" header="Color" body={colorTemplate} />
				<Column
					body={actionTemplate}
					style={{ textAlign: 'center', width: '8em' }}
					header={
						<div style={{ display: 'inline-block' }}>
							<Button iconBefore="settings" theme="bluebrand" size="compact"></Button>
						</div>
					}
				/>
			</DataTable>
		</div>
	);
};

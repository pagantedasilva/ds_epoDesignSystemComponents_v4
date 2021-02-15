import React, { useState, useEffect } from 'react';
import { Badge } from '../../Badge';
import { ButtonGroup } from '../../Button-group';
import { Checkbox } from '../../Checkbox';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { Dropdown } from '../../Dropdown';
import { Tag } from '../../Tag';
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
		width: '250px',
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
				<StatefulPopover expanded={isExpanded} >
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

	return (
		<div>
			<div className="space-inset-xs epo-flex justify-content-between align-items-center">
				<h3 className="m-0">Select filters</h3>
				<div className="epo-flex align-items-center">
					<ButtonGroup mode="checkbox" size="compact">
						<Button iconBefore="filter"></Button>
					</ButtonGroup>
					<div className="ml-xs">
						<Badge theme="green">5</Badge>
					</div>
				</div>
			</div>
			<div className="space-inset-xs ">
				<StatefulPopover expanded={true} title="Panel 1 and 2">
					<div className="epo-row">
						<div className="col-xs-3">
							<Dropdown placeholder="App Type" />
						</div>
						<div className="col-xs-3">
							<Dropdown placeholder="Task name" />
						</div>
						<div className="col-xs-3">
							<Dropdown placeholder="Task type" />
						</div>
						<div className="col-xs-3">
							<Dropdown placeholder="Proced. language" />
						</div>
					</div>
					<hr />
					{/* Tags filters */}
					<div>
						<div className="space-inset-xs epo-flex justify-content-between align-items-center">
							<div className="epo-col">
								{/* {Object.keys(state).map((key, idx) => {
									return (
										<>
											{state[key].length > 0 && (
												<Tag
													key={Date.now() + '-' + idx}
													type="outlined"
													onActionClick={(_e: any) => {
														setFilter(numAppliedFilters - 1);
														dispach({ field: key, value: '' });
													}}
													numberGreen
												>
													{state[key]}
												</Tag>
											)}
										</>
									);
								})} */}
								<Tag type="outlined" numberGreen>
									OB-124324
								</Tag>
							</div>
							<Button>Clear</Button>
						</div>
					</div>
				</StatefulPopover>
			</div>

			<div className="space-inset-xs bg-secondary epo-flex justify-content-between align-items-center">
				<span className="ml-xs">Showing 60 results</span>
				<ButtonGroup mode="checkbox" size="compact">
					<Button iconBefore="settings"></Button>
				</ButtonGroup>
			</div>
			<DataTable
				value={cars}
				greyHeader
				selection={selectedCars3}
				onSelectionChange={(e: any) => setSelectedCars3(e.value)}
			>
				<Column selectionMode="multiple" style={{ width: '3em' }} />
				<Column field="vin" header="Id" sortable={true} />
				<Column field="year" header="Year" sortable={true} />
				<Column field="color" header="Color" sortable={true} />
			</DataTable>
		</div>
	);
};

import React, { useState } from 'react';
import { Column } from '../../Column';
import { scrollData } from './mockData/exampleData';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { LockOutline } from '../../../Icons/LockOutline';
import { LockOpen } from '../../../Icons/LockOpen';
import { Primary } from '@storybook/addon-docs';
import { Button } from '../../Button';

export default {
	title: 'Information/DataTable/Behaviors',
	component: DataTable,
	argTypes: {},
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

export const HeaderAndColumnSticky = () => {
	const [customers, setCustomers] = useState(scrollData);
	const [lockedCustomers, setLockedCustomers] = useState([]);

	const header = (
		<div className="p-datatable-title p-datatable-divider">
			<h3>Horizontal and Vertical</h3>
		</div>
	);

	const lockTemplate = (rowData, options) => {
		const icon = options.frozenRow ? <LockOutline /> : <LockOpen />;
		const disabled = options.frozenRow ? false : lockedCustomers.length >= 2;

		return (
			<Button
				endEnhancer={icon}
				disabled={disabled}
				theme="tertiary"
				onClick={() => toggleLock(rowData, options.frozenRow, options.rowIndex)}
			/>
		);
	};

	const toggleLock = (data, frozen, index) => {
		let _lockedCustomers, _unlockedCustomers;

		if (frozen) {
			_lockedCustomers = lockedCustomers.filter((c, i) => i !== index);
			_unlockedCustomers = [...customers, data];
		} else {
			_unlockedCustomers = customers.filter((c, i) => i !== index);
			_lockedCustomers = [...lockedCustomers, data];
		}

		_unlockedCustomers.sort((val1, val2) => {
			return val1.id < val2.id ? -1 : 1;
		});

		setLockedCustomers(_lockedCustomers);
		setCustomers(_unlockedCustomers);
	};

	return (
		<DataTable header={header} value={customers} frozenValue={lockedCustomers} scrollHeight="400px" scrollable>
			<Column
				field="year"
				header="Year"
				style={{ minWidth: '100px' }}
				className="border-right border-light"
				frozen
			/>
			<Column field="brand" header="Brand" style={{ minWidth: '350px' }} />
			<Column field="color" header="Color" style={{ minWidth: '350px' }} />
			<Column field="color" header="Color2" style={{ minWidth: '350px' }} />
			<Column field="color" header="Color3" style={{ minWidth: '150px' }} />
			<Column
				style={{ flex: '0 0 4rem', minWidth: '50px' }}
				body={lockTemplate}
				frozen
				className="border-left border-light"
				alignFrozen="right"
			></Column>
		</DataTable>
	);
};

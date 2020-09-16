import { Button } from 'components/button';
import { Dropdown } from 'components/dropdown';
import { DropdownPanel } from 'components/dropdown-panel';
import { Tag } from 'components/tag';
import React, { useState, useReducer } from 'react';

import { DataPanelFilter } from './DataMD';
import { Table } from './Table';


const intitialStateFilter = {
	appType: '',
	taskName: '',
	taskType: '',
	language: '',
	month: '',
	dossier: '',
};

function reducer(state: any, { field, value }: any) {
	return {
		...state,
		[field]: value,
	};
}
export const PanelFilter = (_props: any) => {
	const [state, dispach] = useReducer(reducer, intitialStateFilter);

	const [expanded, setExpanded] = React.useState(false);
	const [numAppliedFilters, setFilter] = useState(0);
	const [activeFirstName, setFirsnameHeader] = useState(true);
	const [activeLastName, setLastNameHeader] = useState(true);
	const [activeLocation, setLocationHeader] = useState(true);
	const [activeVisitCount, setVistiCountHeader] = useState(true);

	const users = DataPanelFilter;

	const [tableData, setTableData] = React.useState({
		users: users,
		detailsOpenedItems: [],
		selectedItems: [],
	});

	const onAddFilter = (e: any, name: string) => {
		if (e.detail.value.length === 0) {
			setFilter(numAppliedFilters - 1);
		} else if (state[name].length === 0 && state[name] !== e.detail.value) {
			setFilter(numAppliedFilters + 1);
		}

		dispach({ field: name, value: e.detail.value });
	};
	const onRemoveFilters = () => {
		setFilter(0);
		// eslint-disable-next-line array-callback-return
		Object.keys(state).map(key => {
			dispach({ field: key, value: '' });
		});
	};

	/* const  tableDataonGridClick = (item) => {
		let data: any[] = [];

		data = tableData.detailsOpenedItems.includes(item)
		? tableData.detailsOpenedItems.filter(i => i !== item)
		: tableData.detailsOpenedItems.concat(item);
		return data;
	} */

	const onGridClick = (e: any) => {
		if (e.target.checked !== undefined) {
			// Let's ignore selection column clicks
			return;
		}
		let grid = e.target;
		while (!grid.getEventContext) grid = grid.parentNode;
		const { item } = grid.getEventContext(e);

		/* setTableData({
			...tableData,
			detailsOpenedItems: tableData.detailsOpenedItems.includes(item)
				? tableData.detailsOpenedItems.filter(i => i !== item)
				: tableData.detailsOpenedItems.concat(item),
		}); */
	};

	const removeSelected = () => {
		/* setTableData({
			...tableData,
			users: tableData.users.filter((u: any) => !tableData.selectedItems.includes(u)),
			selectedItems: [],
		}); */
	};

	const restoreData = () => {
		setTableData({
			...tableData,
			users: DataPanelFilter,
		});
	};

	const itemHeaderSelected = (e: any) => {
		let name = e.detail.value.name;
		name === 'firstName' && setFirsnameHeader(!activeFirstName);
		name === 'lastName' && setLastNameHeader(!activeLastName);
		name === 'location' && setLocationHeader(!activeLocation);
		name === 'visitCounter' && setVistiCountHeader(!activeVisitCount);

		const item = e.detail.value;
		if (item.checkable) {
			item.checked = !item.checked;
		}
	};
	return (
			<div>
				{/* Grid table */}
				<Table />
				<div className="mt-l">
					<div className="epo-flex align-items-end">
						<Button theme="secondary" disabled={!tableData.selectedItems.length} onClick={removeSelected}>
							Remove selected ({tableData.selectedItems.length})
						</Button>
						<Button
							theme="secondary"
							disabled={!(tableData.users.length < DataPanelFilter.length)}
							onClick={restoreData}
						>
							Submit data
						</Button>
					</div>
				</div>
			</div>
	);
};

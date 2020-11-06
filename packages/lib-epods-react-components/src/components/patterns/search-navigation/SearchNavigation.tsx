import React, { useState } from 'react';
import { Badge, Button, Column, DataTable, Dialog, Dropdown, DropdownPanel, Input, Tag } from 'index';

import '@epo/css-framework-alpha/lib/index.min.css';

const users = [
	{ email: 'mr@email.com', tlf: '685555475', last: 'Curtis', first: 'Mary' },
	{ email: 'pol@email.com', tlf: '612896475', last: 'Stevens', first: 'Pol' },
	{ email: 'jh@email.com', tlf: '678846475', last: 'Gray', first: 'Jhon' },
	{ email: 'pr@email.com', tlf: '655546475', last: 'Cranch', first: 'Peter' },
];

const displaySelection = (data: any) => {
	if (!data || data.length === 0) {
		return (
			<div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
				<div>No Selection</div>
				<div>
					<Button theme="secondary" iconBefore="settings"></Button>
				</div>
			</div>
		);
	} else {
		return (
			<div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
				<div>
					Selected {data.length} of {users.length} users
				</div>
				<div>
					<Button theme="secondary" iconBefore="settings"></Button>
				</div>
			</div>
		);
	}
};

const SearchNavigation = () => {
	const [app, setApp] = useState<any>([]);
	const [month, setMonth] = useState<any>([]);
	const [language, setLanguage] = useState<any>([]);
	const [task, setTask] = useState<any>([]);
	const [isExpanded, setExpanded] = useState(true);
	const [usersSelected, setUsers] = useState([]);

	return (
		<div>
			<div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
				<div>
					<h4>Select Filters</h4>
				</div>
				<div>
					<Button
						theme="secondary"
						iconBefore="filter_list"
						onClick={() => setExpanded(!isExpanded)}
					></Button>
					<Badge color="green">5</Badge>
				</div>
			</div>
			<DropdownPanel expanded={isExpanded} title="Panel 1 and 2">
				<div className="epo-flex epo-flex-wrap epo-flex-justify-between">
					<div style={{ width: '200px', padding: '10px' }}>
						<Dropdown
							preset={'select'}
							placeHolder="App type..."
							options={[
								{ label: 'Management', id: 'app1' },
								{ label: 'Insurance', id: 'app2' },
							]}
							value={app}
							onChange={({ value }: any) => setApp(value[0])}
						/>
					</div>
					<div style={{ width: '200px', padding: '10px' }}>
						<Dropdown
							preset={'select'}
							options={[
								{ label: 'Task 1', id: 't1' },
								{ label: 'Task 2', id: 't2' },
								{ label: 'Task 3', id: 't3' },
							]}
							value={task}
							onChange={({ value }: any) => setTask(value[0])}
						/>
					</div>
					<div style={{ width: '200px', padding: '10px' }}>
						<Dropdown
							preset={'select'}
							options={[
								{ label: 'Cobol', id: 'cobol' },
								{ label: 'Perl', id: 'perl' },
								{ label: 'Java', id: 'java' },
							]}
							value={language}
							onChange={({ value }: any) => setLanguage(value[0])}
						/>
					</div>
					<div style={{ width: '200px', padding: '10px' }}>
						<Dropdown
							preset={'select'}
							options={[
								{ label: 'January', id: 'ja' },
								{ label: 'February', id: 'feb' },
								{ label: 'July', id: 'july' },
							]}
							value={month}
							onChange={({ value }: any) => setMonth(value[0])}
						/>
					</div>
				</div>
				<hr />	
				<div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
					<div
						className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center"
						style={{ padding: '10px' }}
					>
						<Tag variant="solid" kind="positive">
							Cobol
						</Tag>
					</div>
					<div>
						<Button theme="primary">All filters</Button>
					</div>
				</div>
			</DropdownPanel>
			<div>
				<DataTable
					value={users}
					header={displaySelection(usersSelected)}
					selection={usersSelected}
					onSelectionChange={(e: any) => setUsers(e.value)}
				>
					<Column selectionMode="multiple" style={{ width: '3em' }} />
					<Column field="first" header="First name" />
					<Column field="last" header="Last name" />
					<Column field="email" header="email" />
					<Column field="tlf" header="Telephone" />
				</DataTable>
			</div>
		</div>
	);
};

export default SearchNavigation;

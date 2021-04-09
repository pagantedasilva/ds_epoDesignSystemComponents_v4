import React from 'react';
import { Table } from './Table';
import { Link } from '../../Link';
import { Breadcrumbs } from '../../Breadcrumbs';
import { Tabs } from '../../Tabs-motion';
import { Tab } from '../../Tab-motion';
import { SideBar } from '../../Sidebar';

const Main: React.FC = () => {
	const content = [
		{
			name: 'search',
			label: 'Dosier search',
			icon: 'search',
			tooltip: 'Dosier search',
			url: 'javascript:void(0)',
			action: () => alert('Dosier Search'),
		},
		{
			name: 'events',
			label: 'Events',
			icon: 'assessment',
			tooltip: 'Events',
			url: 'javascript:void(0)',
			action: () => alert('Events'),
		},
		{
			name: 'warnings',
			label: 'Warnings',
			icon: 'warning',
			tooltip: 'Warnings',
			url: 'javascript:void(0)',
			action: () => alert('Warnings'),
		},
	];

	return (
		<div className="epo-flex" style={{ height: '100%' }}>
			<div className="epo-col" style={{ overflowY: 'auto' }}>
				<div className="epo-grid-flow">
					<div className="epo-row">
						<div className="col-xs-10 col-xs-shift-1 space-inset-m">
							<Breadcrumbs>
								<Link>Parent page</Link>
								<Link>Subpage</Link>
								<span>Current page</span>
							</Breadcrumbs>
						</div>

						<div className="col-xs-10 col-xs-shift-1 space-inset-s">
							<h1 className="m-0">Simple page title</h1>
						</div>

						<div className="col-xs-10 col-xs-shift-1 space-inset-s">
							<div>
								<Tabs initTab={1}>
									<Tab title="Inbox">
										<Table />
									</Tab>
									<Tab title="History">Content 2</Tab>
									<Tab title="Contacts">Content 3</Tab>
									<Tab title="Settings">Content 4</Tab>
									<Tab title="Administration">Content 4</Tab>
								</Tabs>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Main;

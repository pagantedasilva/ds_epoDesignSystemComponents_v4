import React from 'react';
import { Table } from './Table';
import { SideBar } from '../../Sidebar';
import { SidebarLegacy } from '../../SidebarLegacy';
import { Breadcrumbs } from '../../Breadcrumbs';
import { Link } from '../../Link';
import { Tabs } from '../../Tabs-motion';
import { Tab } from '../../Tab-motion';
import { Form } from './Form';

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
			<div className="border-right">
				<SidebarLegacy items={content as any} isExpanded collapseButton scrollable></SidebarLegacy>
			</div>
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
							<div>
								<Form />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Main;

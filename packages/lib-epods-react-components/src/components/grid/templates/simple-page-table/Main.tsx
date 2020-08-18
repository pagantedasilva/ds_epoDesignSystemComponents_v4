import React from 'react';
import { SideBar as EpoSidebar, Breadcrumbs, Link } from '../../../';
import { Table } from './Table';

const Main: React.FC = () => {
	const content = [
		{
			name: 'search',
			label: 'Dosier search',
			icon: 'search',
			tooltip: 'Dosier search',
			URL: '#',
			action: () => alert('Dosier Search'),
		},
		{
			name: 'events',
			label: 'Events',
			icon: 'assessment',
			tooltip: 'Events',
			URL: '#',
			action: () => alert('Events'),
		},
		{
			name: 'warnings',
			label: 'Warnings',
			icon: 'warning',
			tooltip: 'Warnings',
			URL: '#',
			action: () => alert('Warnings'),
		},
	];

	return (
		<div className="epo-flex" style={{ height: '100%' }}>
			<div className="border-right">
				<EpoSidebar items={content} isExpanded collapseButton scrollable></EpoSidebar>
			</div>
			<div className="epo-col" style={{ overflowY: 'auto' }}>
				<div className="epo-grid-flow">
					<div className="epo-row">
						<div className="col-xs-10 col-xs-shift-1 space-inset-m">
							<Breadcrumbs>
								<Link>Home</Link>
								<Link>Home</Link>
								<Link>Home</Link>
							</Breadcrumbs>
						</div>

						<div className="col-xs-10 col-xs-shift-1  space-inset-m">
							<h1>Header 1</h1>
							<div>
								<Table />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Main;

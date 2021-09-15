import React from 'react';
import { Table } from './Table';
import { Link } from '../../Link';
import { Breadcrumbs } from '../../Breadcrumbs';
import { SidebarLegacy } from '../../SidebarLegacy';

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

import React from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Button, Panel as EpoPanel, Input as EpoTextField, SideBar as EpoSidebar, EpoCard, Icon, Textarea, FormControl, EpoDropdown, Breadcrumbs, Link, Tabs } from '@epo/epods-react-components-alpha';
import { Table } from './Table';

const Main: React.FC = () => {
	const [value, setValue] = React.useState(0);
	
	const textareaHandler = (e: any) => {
		setValue(e.target.value);
	};
	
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

	const tabsItem = [
		{}
	]

	
	const tabsHandler = (e: any) => {
		setValue(e.target.value );
	};

	return (
		<div className="epo-flex" style={{height: '100%'}}>
					<div className="border-right">	
						<EpoSidebar items={content} isExpanded collapseButton scrollable></EpoSidebar>
					</div>
					<div className="epo-col" style={{overflowY: 'auto'}}>		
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

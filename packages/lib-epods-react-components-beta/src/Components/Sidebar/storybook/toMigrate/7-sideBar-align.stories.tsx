import React from 'react';
import { storiesOf } from '@storybook/react';


import { SideBar as EpoSidebar } from '../../';

export default {
	title: 'toMigrate/SideBar',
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

storiesOf('ToMigrate/Navigation/SideBar', module).add('SideBar Align Items', () => (
	<>
		<div
			style={{
				width: '600px',
				height: '600px',
				backgroundColor: '#f9f9f9',
				border: '1px solid #f2f2f2',
				display: 'flex',
			}}
		>
			<div>
				<EpoSidebar
					items={content}
					isExpanded
					collapseButton
					title="Title"
					itemSelected="warnings"
					alignItems="center"
				></EpoSidebar>
			</div>
		</div>
	</>
));

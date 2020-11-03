import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './1-sideBar-base.stories';
import { SideBar as EpoSidebar } from '../../..';
import { boolean, text, object } from '@storybook/addon-knobs';

export default {
	title: 'SideBar',
};

const content = [
	{
		name: 'search',
		label: 'Dosier: this is a long section ',
		icon: 'search',
		tooltip: 'Dosier search',
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Fase - 0',
		icon: 'assessment',
		tooltip: 'Events',
		URL: '#',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Fase - 1',
		icon: 'warning',
		tooltip: 'Warnings',
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'warnings2',
		label: 'Fase - This is a long fase',
		icon: 'warning',
		tooltip: 'Warnings',
		URL: '#',
		action: () => alert('Warnings'),
	},
];

storiesOf('Playground|Navigation/SideBar', module)
	.addParameters({
		info: { disable: false, propTables: [EpoSidebar], inline: true },
	})
	.add('SideBar Playground', () => (
		<StyletronProvider value={engine}>
			<div
				style={{
					width: '600px',
					height: '500px',
					backgroundColor: '#f9f9f9',
					border: '1px solid #f2f2f2',
					display: 'flex',
				}}
			>
				<div style={{ width: '150px' }}>
					<EpoSidebar
						items={object('items', content)}
						bottomItems={content}
						isExpanded={boolean('isExpanded', true)}
						// title={text('title', 'Title')}
						itemSelected={text('itemSelected', 'warnings')}
						alignItems={text('alignItems', '')}
						collapseButton={boolean('collapseButton', true)}
						scrollable={boolean('scrollable', true)}
					></EpoSidebar>
				</div>
			</div>
		</StyletronProvider>
	));

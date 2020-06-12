import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { SideBar as EpoSidebar, Icon } from '../../../../src';
import { boolean, text, object, number } from '@storybook/addon-knobs';

export default {
	title: 'SideBar',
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
		label: 'False - 0',
		icon: 'assessment',
		tooltip: 'Events',
		URL: '#',
		action: () => alert('Events'),
		allowed: false,
		displayMode: 0,
	},
	{
		name: 'warnings',
		label: 'False - 1',
		icon: 'warning',
		tooltip: 'Warnings',
		URL: '#',
		action: () => alert('Warnings'),
		allowed: false,
		displayMode: 1,
	},
];

storiesOf('SideBar', module)
	.addParameters({
		info: { disable: false, propTables: [EpoSidebar], inline: true },
	})
	.add('SideBar Playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '600px', height: '300px', backgroundColor: '#f2f2f2' }}>
				<EpoSidebar
					items={object('items', content)}
					isExpanded={boolean('isExpanded', true)}
					title={text('title', 'Title')}
					itemSelected={text('itemSelected', 'warnings')}
					alignItems={text('alignItems', '')}
					widthExpanded={text('widthExpanded', '')}
					collapseButton={boolean('collapseButton', true)}
					scrollable={boolean('scrollable', true)}
				></EpoSidebar>
			</div>
		</StyletronProvider>
	));

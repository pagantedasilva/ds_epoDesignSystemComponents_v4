import React from 'react';
import { storiesOf } from '@storybook/react';

import { Breadcrumbs as EpoBreadcrumbs } from '../../../../src';
import { Link as EpoLink, Icon } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';

import { text } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Breadcrumbs',
};

const values = [
	{ label: 'Link two 0', url: '#' },
	{ label: 'Allowed: undefined', url: '#', allowed: undefined },
	{ label: 'Allowed: true', url: '#', allowed: true, displayMode: 0, denied: <Icon icon="warning" /> },
	{
		label: 'Allowed: false, displayMode: 0',
		url: '#',
		allowed: false,
		displayMode: 0,
		denied: <Icon icon="warning" />,
	},
	{
		label: 'Allowed: false, displayMode: 1',
		url: '#',
		allowed: false,
		displayMode: 1,
		denied: <Icon icon="warning" />,
	},
];

// const items = values.map((item, key) => <EpoLink key={Date.now() + '-' + key} {...item}></EpoLink>);

// let expanded = false;
storiesOf('Breadcrumbs', module)
	.addParameters({
		info: { disable: false, propTables: [EpoBreadcrumbs], inline: true },
	})
	.add('Breadcrumb Playground', () => (
		<StyletronProvider value={engine}>
			<EpoBreadcrumbs items={values}>
				<EpoLink url="#parent" iconBefore={text('Icon', 'home')}></EpoLink>
				{/* {items}
				<span>Current</span> */}
			</EpoBreadcrumbs>
		</StyletronProvider>
	));

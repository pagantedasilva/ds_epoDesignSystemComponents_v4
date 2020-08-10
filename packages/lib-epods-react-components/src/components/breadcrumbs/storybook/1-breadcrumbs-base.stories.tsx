import React from 'react';
import { storiesOf } from '@storybook/react';

import { Breadcrumbs as EpoBreadcrumbs } from '../';
import { Provider as StyletronProvider } from 'styletron-react';

import { Client as Styletron } from 'styletron-engine-atomic';
import { engine } from './0-breadcrumbs-info.stories';

export default {
	title: 'Breadcrumbs',
};

const values = [{ label: 'Link 1', url: '#' }, { label: 'Link 2', url: '#' }, { label: 'Link 3' }];

// TODO: Commented line because of a logic change
// const items = values.map((item, key) => <EpoLink key={Date.now() + '-' + key} {...item}></EpoLink>);

// let expanded = false;
storiesOf('Breadcrumbs', module)
	.addParameters({
		info: {
			disable: true,
		},
	})
	.add('Breadcrumb base', () => (
		<StyletronProvider value={engine}>
			<EpoBreadcrumbs items={values}>
				{/* {items} */}
				{/* <span>Current</span> */}
			</EpoBreadcrumbs>
		</StyletronProvider>
	));

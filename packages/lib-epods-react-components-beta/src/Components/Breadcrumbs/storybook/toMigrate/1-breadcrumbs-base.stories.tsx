import React from 'react';
import { storiesOf } from '@storybook/react';
import { Breadcrumbs as EpoBreadcrumbs } from '../../';

export default {
	title: 'Breadcrumbs',
};

const values = [{ label: 'Link 1', url: '#' }, { label: 'Link 2', url: '#' }, { label: 'Link 3' }];

// TODO: Commented line because of a logic change
// const items = values.map((item, key) => <EpoLink key={Date.now() + '-' + key} {...item}></EpoLink>);

// let expanded = false;
storiesOf('Navigation/Breadcrumbs', module).add('Breadcrumb base', () => (
		<EpoBreadcrumbs items={values}>
			{/* {items} */}
			{/* <span>Current</span> */}
		</EpoBreadcrumbs>
));

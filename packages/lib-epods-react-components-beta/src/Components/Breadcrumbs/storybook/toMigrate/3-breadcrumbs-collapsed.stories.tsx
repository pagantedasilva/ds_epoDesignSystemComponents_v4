import React from 'react';
import { storiesOf } from '@storybook/react';
import { Breadcrumbs as EpoBreadcrumbs } from '../../';
import { Link } from '../../../Link';
import { MIcon } from '../../../Icon';

export default {
	title: 'Breadcrumbs',
};

const values = [
	{ label: 'Link 1', url: '#' },
	{ label: 'Link 2', url: '#' },
	{ label: 'Link 3', url: '#' },
	{ label: 'Link 4', url: '#' },
	{ label: 'Link 5', url: '#' },
	{ label: 'Link 6', url: '#' },
	{ label: 'Link 7', url: '#' },
	{ label: 'Link 8', url: '#' },
	{ label: 'Link 9', url: '#' },
	{ label: 'Link 10', url: '#' },
	{ label: 'Link 11', url: '#' },
];

// TODO: Commented line because of a logic change
// const items = values.map((item, key) => <EpoLink key={Date.now() + '-' + key} {...item}></EpoLink>);

// let expanded = false;
storiesOf('Navigation/Breadcrumbs', module).add('Breadcrumb collapsed', () => (
	<>
		<EpoBreadcrumbs items={values} collapse>
			<Link url="#parent"><MIcon icon="home" style={{fontSize: '18px', verticalAlign: 'sub'}} /></Link>
		</EpoBreadcrumbs>
		<br />
		<br />
		<EpoBreadcrumbs items={values} collapse></EpoBreadcrumbs>
	</>
));

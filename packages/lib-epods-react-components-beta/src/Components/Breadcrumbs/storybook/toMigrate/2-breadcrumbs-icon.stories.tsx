import React from 'react';
import { storiesOf } from '@storybook/react';
import { Breadcrumbs as EpoBreadcrumbs } from '../../';
import { MIcon } from '../../../Icon';
import { Link } from '../../../Link';
import { StyledLink } from 'baseui/link';

export default {
	title: 'Breadcrumbs',
};

const values = [
	{ label: 'Link 1', url: '#' },
	{ label: 'Link 2', url: '#' },
	{ label: 'current', url: '#' },
];

// const items = values.map((item, key) => <Link key={Date.now() + '-' + key} {...item}></Link>);

// let expanded = false;
storiesOf('Navigation/Breadcrumbs', module).add('Breadcrumb Icon', () => (
	<>
		<EpoBreadcrumbs>
			<Link url="#parent" iconBefore="home"></Link>
			<Link url="#parent" >Link 1</Link>
			<Link url="#parent" >Link 2</Link>
			<span>current</span>
		</EpoBreadcrumbs>
		</>
));

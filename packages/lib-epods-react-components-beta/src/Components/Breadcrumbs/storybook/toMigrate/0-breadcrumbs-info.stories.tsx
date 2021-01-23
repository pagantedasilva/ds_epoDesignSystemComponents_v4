import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Breadcrumbs } from '../..';
import { Link } from '../../../Link';

export default {
	title: 'Breadcrumbs',
	component: Breadcrumbs,
};
const Demo = () => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<Breadcrumbs>
				<Link url="#parent">Home</Link>
				<Link url="#parent">Parent</Link>
				<span>Current</span>
			</Breadcrumbs>
		</div>
	);
};
storiesOf('Navigation/Breadcrumbs', module)
	.add('Breadcrumbs', () => (<Demo />));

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
	<p>
		Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} iconBefore="open_in_new" /> 
		adipisicing elit. Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} iconAfter="open_in_new" /> 
		adipisicing elit.
	</p>
	<p>f af af asdf asdf asdf as <Link url="#parent" iconBefore="home">Home</Link> we wer qwr qwr wrqwer qwre wqer
	 ghjfgj fj fgj <Link url="#parent" >Link 1</Link> zxcv zxcvz xvzxcv zxcv</p>
		<EpoBreadcrumbs>
			<Link url="#parent"><MIcon icon="home" style={{fontSize: '18px', verticalAlign: 'sub'}} /></Link>
			<Link url="#parent" >Link 1</Link>
			<Link url="#parent" >Link 2</Link>
			<span >current</span>
		</EpoBreadcrumbs>
		</>
));

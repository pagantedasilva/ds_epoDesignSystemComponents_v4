import React from 'react';
import { storiesOf } from '@storybook/react';

import { Link } from '../..';


export const linkBaseStory = {
	title: 'Link',
	component: Link,
};

storiesOf('Navigation/Link', module).add('Link', () => (
	<>
		<h2>Default</h2>
		<Link url={'#'} label={'Link text'} />
		<hr />
		<h2>Icon + text</h2>
		<Link url={'#'} label={'Link text'} iconBefore="open_in_new" />
		<hr />
		<h2>Text + icon</h2>
		<Link url={'#'} label={'Link text'} iconAfter="open_in_new" />
		<hr />
	</>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Link } from '../..';

export const linkDisabledStory = {
	title: 'Link',
	component: Link,
};

storiesOf('Navigation/Link', module).add('Link disabled', () => (
	<>
		<h2>Disabled</h2>
		<Link disabled label={'Link text'} iconAfter="open_in_new" />
	</>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Link } from '../..';

export const linkBaseStory = {
	title: 'Link',
	component: Link,
};

storiesOf('Navigation/Link', module).add('Link', () => (
	<>
		<Link url={'#'} label={'Link text'} />
	</>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Link } from '../..';

export const linkDisabledStory = {
	title: 'toMigrate/Link',
	component: Link,
};

storiesOf('ToMigrate/Navigation/Link', module).add('Link disabled', () => (
	<>
		<Link disabled label={'Link text'} iconAfter="open_in_new" />
	</>
));

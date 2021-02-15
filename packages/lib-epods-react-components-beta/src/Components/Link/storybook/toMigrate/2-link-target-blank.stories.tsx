import React from 'react';
import { storiesOf } from '@storybook/react';
import { Link } from '../..';

export const linkTargetBlankStory = {
	title: 'toMigrate/Link',
	component: Link,
};

storiesOf('ToMigrate/Navigation/Link', module).add('Link target blank and tabIndex', () => (
	<>
		<Link url="#" label="Link text" allowed target="_blank" />
	</>
));

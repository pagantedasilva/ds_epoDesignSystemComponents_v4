import React from 'react';
import { storiesOf } from '@storybook/react';

import { Link } from '../..';


export const linkTargetBlankStory = {
	title: 'Link',
	component: Link,
};

storiesOf('Navigation/Link', module).add('Link target blank and tabIndex', () => (
	<>
		<p>This is a paragraph that contains a <Link url="#" label="Link text" allowed target="_blank" /> between text.</p>
	</>
));

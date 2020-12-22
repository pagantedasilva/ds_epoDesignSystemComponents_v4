import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link } from '../..';
import { engine } from '../../../../../.storybook/StyletronEngine';

export const linkDisabledStory = {
	title: 'Link',
	component: Link,
};

storiesOf('Navigation/Link', module).add('Link disabled', () => (
	<StyletronProvider value={engine}>
		<h2>Disabled</h2>
		<Link disabled label={'Link text'} iconAfter="open_in_new" />
	</StyletronProvider>
));

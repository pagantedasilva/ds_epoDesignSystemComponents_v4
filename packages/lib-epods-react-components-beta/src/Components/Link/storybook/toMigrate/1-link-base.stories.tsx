import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link } from '../..';
import { engine } from '../../../../../.storybook/StyletronEngine';

export const linkBaseStory = {
	title: 'Link',
	component: Link,
};

storiesOf('Navigation/Link', module).add('Link', () => (
	<StyletronProvider value={engine}>
		<h2>Default</h2>
		<Link url={'#'} label={'Link text'} />
		<hr />
		<h2>Icon + text</h2>
		<Link url={'#'} label={'Link text'} iconBefore="open_in_new" />
		<hr />
		<h2>Text + icon</h2>
		<Link url={'#'} label={'Link text'} iconAfter="open_in_new" />
		<hr />
	</StyletronProvider>
));

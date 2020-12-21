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
		<Link url={'#'} label={'Link text'} iconBefore="edit" />
	</StyletronProvider>
));

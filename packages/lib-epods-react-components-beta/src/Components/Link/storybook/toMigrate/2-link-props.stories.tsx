/* eslint-disable jsx-a11y/tabIndex-no-positive */
import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link } from '../..';
import { engine } from '../../../../../.storybook/StyletronEngine';

export const linkTargetBlankStory = {
	title: 'Link',
	component: Link,
};

storiesOf('Navigation/Link', module).add('Link target blank and tabIndex', () => (
	<StyletronProvider value={engine}>
		<Link url="#" label="Link text" allowed={true} target="_blank" />
	</StyletronProvider>
));

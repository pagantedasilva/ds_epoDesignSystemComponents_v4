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
		<p>This is a paragraph that contains a <Link url="#" label="Link text" allowed target="_blank" /> between text.</p>
	</StyletronProvider>
));

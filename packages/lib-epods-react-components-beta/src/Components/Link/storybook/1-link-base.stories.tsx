import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link } from '../';
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs';
import { DocLink } from '../doc';
import { action } from '@storybook/addon-actions';
import { engine } from './1-link-info.stories';

export const linkBaseStory = {
	title: 'Link',
	decorators: [withKnobs],
};

storiesOf('Navigation/Link', module).add('Link', () => (
	<StyletronProvider value={engine}>
		<Link url={'#'} label={'Link text'} iconBefore="edit" />
	</StyletronProvider>
));

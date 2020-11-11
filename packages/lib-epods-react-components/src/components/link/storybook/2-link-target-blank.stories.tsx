/* eslint-disable jsx-a11y/tabindex-no-positive */
import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link, Icon } from '../../..';
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs';
import { DocLink } from '../doc';
import { action } from '@storybook/addon-actions';
import { engine } from './1-link-info.stories';

export default {
	title: 'Link',
	decorators: [withKnobs],
};

storiesOf('Navigation/Link', module)
	.add('Link target blank and tabIndex', () => (
		<StyletronProvider value={engine}>
				<Link url="#" label="Link text" allowed={true} target="_blank" />
				<Link url="#" label="Link text" allowed={true} tabIndex={'2'} />
		</StyletronProvider>
	));

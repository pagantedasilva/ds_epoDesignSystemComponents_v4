import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link } from '../';
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs';
import { DocLink } from '../doc';
import { action } from '@storybook/addon-actions';
import { engine } from './1-link-info.stories';
import { Icon } from '../../Icon';

export const linkPlaygroundStory = {
	title: 'Link',
	decorators: [withKnobs],
};

storiesOf('Playground|Navigation/Link', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocLink],
			inline: true,
			source: false,
			text: `
			export const Demo = () => {
				return (					
					<Link url='#' label='Link text' />
				);
			};`,
		},
	})
	.add('Link', () => (
		<StyletronProvider value={engine}>
			<Link
				url={text('URL', '#')}
				label={text('Label', 'Link text')}
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 0)}
				denied={<Icon icon="warning" />}
				onClick={action('clicked')}
			/>
		</StyletronProvider>
	));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link, Icon } from '../../..';
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocLink } from '../doc';
import { action } from '@storybook/addon-actions';
export const engine = new Styletron({ prefix: 'epo-link-' });

export default {
	title: 'Link',
	decorators: [withKnobs],
};

storiesOf('Navigation/Link', module)
	.addParameters({
		info: { disable: false, propTables: [DocLink], inline: true },
	})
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
	.add('Link info', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
				<Link
					url={text('URL', '#')}
					label={text('Label', 'Link text')}
					allowed={boolean('allowed', true)}
					displayMode={number('mode', 0)}
					denied={<Icon icon="warning" />}
					onClick={action('clicked')}
				/>
			</div>
		</StyletronProvider>
	));

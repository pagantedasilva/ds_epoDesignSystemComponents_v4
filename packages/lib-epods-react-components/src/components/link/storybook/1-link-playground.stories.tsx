import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link as EpoLink, Icon } from '../../..';
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-link-' });

export default {
	title: 'Link',
	decorators: [withKnobs],
};

storiesOf('Link', module)
	.addParameters({
		info: { disable: false, propTables: [EpoLink], inline: true },
	})
	.add('Link playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
				<EpoLink
					url={text('URL', '#')}
					label={text('Label', 'Link text')}
					allowed={boolean('allowed', true)}
					displayMode={number('mode', 0)}
					denied={<Icon icon="warning" />}
				/>
			</div>
		</StyletronProvider>
	));

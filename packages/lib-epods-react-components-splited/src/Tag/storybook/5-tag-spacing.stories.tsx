import React from 'react';

import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Tag } from '../index';
import DocTag from '../doc';

export const engine = new Styletron({ prefix: 'epo-tag-' });

export default {
	title: 'Tag',
};

storiesOf('Spacing|Information/Tag', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocTag],
			inline: true,
			source: false,
			text: `
	export const Demo = () => {
		return (		
			<Tag>default</Tag>
			<Tag>long text inside the tag</Tag>
		);
	};`,
		},
	})
	.add('Tag spacing', () => (
		<StyletronProvider value={engine}>
			<Tag spacing="mr-xl">default</Tag>
			<Tag>long text inside the tag</Tag>
		</StyletronProvider>
	));

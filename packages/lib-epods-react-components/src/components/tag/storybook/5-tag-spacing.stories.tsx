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

storiesOf('Information/Tag/Examples', module)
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
			<Tag spacing="space-inset-l">default</Tag>
			<Tag>long text inside the tag</Tag>
		</StyletronProvider>
	));

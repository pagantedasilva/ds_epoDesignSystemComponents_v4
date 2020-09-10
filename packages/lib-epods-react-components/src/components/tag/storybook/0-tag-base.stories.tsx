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

<<<<<<< HEAD
storiesOf('Information/Tag', module)
.addParameters({
	info: {
		disable: false,
		propTables: [DocTag],
		inline: true,
		source: false,
		text: `
=======
storiesOf('Tag', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocTag],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
	export const Demo = () => {
		return (		
			<Tag>default</Tag>
			<Tag>long text inside the tag</Tag>
		);
	};`,
		},
	})
	.add('Tag basic usage', () => (
		<StyletronProvider value={engine}>
			<Tag>default</Tag>
			<Tag>long text inside the tag</Tag>
		</StyletronProvider>
	));

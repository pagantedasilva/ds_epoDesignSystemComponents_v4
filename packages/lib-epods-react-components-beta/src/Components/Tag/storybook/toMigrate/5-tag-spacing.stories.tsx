import React from 'react';

import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Tag',
};

storiesOf('Information/Tag', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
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

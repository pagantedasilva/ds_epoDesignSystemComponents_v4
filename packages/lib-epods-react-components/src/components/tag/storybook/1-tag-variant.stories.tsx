import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { engine } from './0-tag-base.stories';
import { Tag } from '../index';
import { DocTag } from '../doc';

export default {
	title: 'Tag',
};

storiesOf('Tag', module)
	.addParameters({
		info: {
			propTables: [DocTag],
			text: `
			<Tag variant="light">light</Tag>
			<Tag variant="solid">solid</Tag>
			<Tag variant="outlined">outlined</Tag>
`,
		},
	})
	.add('Tag variants', () => (
		<StyletronProvider value={engine}>
			<Tag variant="light">light</Tag>
			<Tag variant="solid">solid</Tag>
			<Tag variant="outlined">outlined</Tag>
		</StyletronProvider>
	));

import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { engine } from './0-tag-base.stories';
import { Tag } from '../index';
import DocTag from '../doc';

export default {
	title: 'Tag',
};

storiesOf('Information/Tag/Examples', module)
	.addParameters({
		info: {
			propTables: [DocTag],
			text: `
			<Tag kind="neutral">neutral</Tag>
			<Tag kind="primary">primary</Tag>
			<Tag kind="accent">information</Tag>
			<Tag kind="positive">success</Tag>
			<Tag kind="warning">warning</Tag>
			<Tag kind="negative">error</Tag>
`,
		},
	})
	.add('Tag kinds', () => (
		<StyletronProvider value={engine}>
			<Tag kind="neutral">neutral</Tag>
			<Tag kind="primary">primary</Tag>
			<Tag kind="accent">information</Tag>
			<Tag kind="positive">success</Tag>
			<Tag kind="warning">warning</Tag>
			<Tag kind="negative">error</Tag>
		</StyletronProvider>
	));

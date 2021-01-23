import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';

import { storiesOf } from '@storybook/react';
import { Tag } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Tag',
};

storiesOf('Information/Tag', module)
	.addParameters({
		info: {
			propTables: [],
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

import React from 'react';


import { storiesOf } from '@storybook/react';
import { Tag } from '../../';


export default {
	title: 'toMigrate/Tag',
};

storiesOf('ToMigrate/Information/Tag', module)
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
		<>
			<Tag kind="neutral">neutral</Tag>
			<Tag kind="primary">primary</Tag>
			<Tag kind="accent">information</Tag>
			<Tag kind="positive">success</Tag>
			<Tag kind="warning">warning</Tag>
			<Tag kind="negative">error</Tag>
		</>
	));

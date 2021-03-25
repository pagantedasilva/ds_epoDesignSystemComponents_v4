import React from 'react';
import { storiesOf } from '@storybook/react';
import { TreeView } from '../../';
import DocTreeView from '../../doc';
import { Demo } from './story-components';

export default {
	title: 'toMigrate/TreeView',
	component: TreeView,
};

storiesOf('ToMigrate/Navigation/TreeView', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocTreeView],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<TreeView data={initialData} />
			);
		};`,
		},
	})
	.add('TreeView', () => (
			<div style={{ maxWidth: '400px' }}>
				<Demo />
			</div>
	));

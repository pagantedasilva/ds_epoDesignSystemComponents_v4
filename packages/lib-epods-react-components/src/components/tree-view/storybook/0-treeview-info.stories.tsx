import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-treeviewnew-' });
import { TreeView } from '../../..';
import DocTreeView from '../doc';
import { Demo } from './story-components';

export default {
	title: 'TreeView',
	component: TreeView,
};

storiesOf(' Navigation/TreeView', module)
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
	.add('TreeView info', () => (
		<StyletronProvider value={engine}>
			<div style={{ maxWidth: '400px' }}>
				<Demo />
			</div>
		</StyletronProvider>
	));

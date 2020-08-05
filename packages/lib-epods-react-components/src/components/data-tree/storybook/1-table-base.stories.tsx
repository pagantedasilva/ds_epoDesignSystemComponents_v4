import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTree, Button, Feedback as EpoFeedback } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-table-' });
import { State, Store } from '@sambego/storybook-state';
import { Column } from 'primereact/column';
import { TreeTableDemo } from './story-components';

export default {
	title: 'DataTree',
	component: DataTree,
};

storiesOf('DataTree', module)
	.addParameters({
		info: { disable: false, propTables: [DataTree], inline: false },
	})
	.add('DataTree base', () => (
		<StyletronProvider value={engine}>
			<TreeTableDemo />
		</StyletronProvider>
	));


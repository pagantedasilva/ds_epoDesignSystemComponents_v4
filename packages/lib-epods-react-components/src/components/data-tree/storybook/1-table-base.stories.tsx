import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { DataTree, Button, Feedback as EpoFeedback, EpoDataTree } from '../..';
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
		info: {
			disable: false,
			propTables: [EpoDataTree],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			const data = [
				{
					key: '0',
					data: { name: 'Applications', size: '100kb', type: 'Folder' },
					children: [
						{
							key: '0-0',
							data: { name: 'React', size: '25kb', type: 'Folder' },
							children: [
								{ key: '0-0-0', data: { name: 'react.app', size: '10kb', type: 'Application' } },
								{ key: '0-0-1', data: { name: 'native.app', size: '10kb', type: 'Application' } },
								{ key: '0-0-2', data: { name: 'mobile.app', size: '5kb', type: 'Application' } },
							],
						},
						{ key: '0-1', data: { name: 'editor.app', size: '25kb', type: 'Application' } },
						{ key: '0-2', data: { name: 'settings.app', size: '50kb', type: 'Application' } },
					],
				},
				{
					key: '1',
					data: { name: 'Cloud', size: '20kb', type: 'Folder' },
					children: [
						{ key: '1-0', data: { name: 'backup-1.zip', size: '10kb', type: 'Zip' } },
						{ key: '1-1', data: { name: 'backup-2.zip', size: '10kb', type: 'Zip' } },
					],
				},

				...
				
			];
		
			return (
				<DataTree value={nodes}>
					<Column field="name" header="Name" expander></Column>
					<Column field="size" header="Size"></Column>
					<Column field="type" header="Type"></Column>
				</DataTree>
			);
		};`,
		},
	})
	.add('DataTree base', () => (
		<StyletronProvider value={engine}>
			<TreeTableDemo />
		</StyletronProvider>
	));

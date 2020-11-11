import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { FileUpload } from '../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import DocFileUpload from '../doc';
import { Demo } from './story-components';

export const engine = new Styletron({ prefix: 'epo-fileUpload-' });

export default {
	title: 'FileUpload',
	component: FileUpload,
};

storiesOf('Doc|Information', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocFileUpload],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<FileUpload name="demo" url="./upload"></FileUpload>
			);
		};`,
		},
	})
	.add('FileUpload', () => (
		<StyletronProvider value={engine}>
			<Demo />
		</StyletronProvider>
	));

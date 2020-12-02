import React from 'react';
import { FileUpload } from '../../..';
import { engine } from './0-upload-info.stories';
import { Provider as StyletronProvider } from 'styletron-react';
import { storiesOf } from '@storybook/react';

export default {
	title: 'FileUpload',
	component: FileUpload,
};

storiesOf('Information/FileUpload', module)
	.addParameters({
		info: { disable: true, propTables: [FileUpload], inline: false },
	})
	.add('FileUpload base', () => (
		<StyletronProvider value={engine}>
			<FileUpload name="demo" url="./"></FileUpload>
		</StyletronProvider>
	));

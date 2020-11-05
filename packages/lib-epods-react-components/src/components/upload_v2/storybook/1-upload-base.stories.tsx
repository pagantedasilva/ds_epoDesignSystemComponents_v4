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
		info: { disable: false, propTables: [FileUpload], inline: false },
	})
	.add('FileUpload base', () => <FileUpload name="demo" url="./upload"></FileUpload>);

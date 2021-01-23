import React from 'react';
import { FileUpload } from '../../';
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
		<>
			<FileUpload name="demo" url="./"></FileUpload>
		</>
	));

import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { FileUpload } from '../..';
import { Demo } from './story-components';

export default {
	title: 'toMigrate/FileUpload',
	component: FileUpload,
};

storiesOf('ToMigrate/Doc|Information', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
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
		<>
			<Demo />
		</>
	));

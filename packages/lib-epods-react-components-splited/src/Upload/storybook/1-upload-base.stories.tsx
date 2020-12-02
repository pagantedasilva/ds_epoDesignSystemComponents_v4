import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Upload } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-upload-info.stories';
import { DemoA } from './story-components';

export default {
	title: 'Upload',
	component: Upload,
};

storiesOf('Form/Upload/Drupal', module).add('Upload base', () => (
	<StyletronProvider value={engine}>
		<DemoA />
	</StyletronProvider>
));

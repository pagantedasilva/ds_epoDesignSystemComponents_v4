import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Upload, Icon } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-upload-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';
import { DocUpload } from '../doc';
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

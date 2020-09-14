import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Upload, Icon } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-upload-' });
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

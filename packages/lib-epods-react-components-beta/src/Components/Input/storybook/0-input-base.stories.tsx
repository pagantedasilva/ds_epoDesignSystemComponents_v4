import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Demo } from './story-components';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-input-base-' });

export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('Input Base', () => (
	<StyletronProvider value={engine}>
		<Demo />
	</StyletronProvider>
));

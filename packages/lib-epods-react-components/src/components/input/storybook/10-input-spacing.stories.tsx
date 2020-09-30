import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input/Examples', module).add('Input Spacing', () => (
	<StyletronProvider value={engine}>
		<EpoTextField placeholder="compact" label="Input compact" size="compact" spacing="space-inset-l" />
		<br />
		<EpoTextField placeholder="default" label="Input default" size="default" />
		<br />
		<EpoTextField placeholder="large" label="Input large" size="large" />
	</StyletronProvider>
));

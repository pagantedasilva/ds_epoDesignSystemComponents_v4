import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../../../src';

// const engine
import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Input',
};

storiesOf('Input', module).add('Input Sizes', () => (
	<StyletronProvider value={engine}>
		<EpoTextField allowed={true} placeholder="default" label="Input default" size="default" />
		<EpoTextField allowed={true} placeholder="large" label="Input large" size="large" />
		<EpoTextField allowed={true} placeholder="compact" label="Input compact" size="compact" />
	</StyletronProvider>
));

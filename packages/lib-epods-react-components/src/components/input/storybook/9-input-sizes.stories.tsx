import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('Input Sizes', () => (
	<StyletronProvider value={engine}>
<<<<<<< HEAD
		<EpoTextField  placeholder="compact" label="Input compact" size="compact" />
		<br />
		<EpoTextField  placeholder="default" label="Input default" size="default" />
		<br />
		<EpoTextField  placeholder="large" label="Input large" size="large" />
=======
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<h4>Default</h4>
			<EpoTextField placeholder="default" label="Input default" size="default" />
			<br />
			<h4>Large</h4>
			<EpoTextField placeholder="large" label="Input large" size="large" />
			<br />
			<h4>Compact</h4>
			<EpoTextField placeholder="compact" label="Input compact" size="compact" />
		</div>
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
	</StyletronProvider>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Input', module).add('Input Sizes', () => (
	<StyletronProvider value={engine}>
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
	</StyletronProvider>
));

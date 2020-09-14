import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input/Examples', module).add('Input with Error', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<EpoTextField
				placeholder="Placeholder"
				label="Input label"
				errorMessage="Error Message"
				iconAfter="search"
				error
			/>
		</div>
	</StyletronProvider>
));

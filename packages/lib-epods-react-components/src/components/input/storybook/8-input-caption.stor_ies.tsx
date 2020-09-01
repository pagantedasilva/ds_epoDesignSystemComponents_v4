import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Input', module).add('Input with caption', () => (
	<StyletronProvider value={engine}>
		<EpoTextField
			
			placeholder="Placeholder"
			label="Input label"
			iconAfter="search"
			caption="Caption"
		/>
	</StyletronProvider>
));

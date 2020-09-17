import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input/Examples', module).add('Input Disabled', () => (
	<StyletronProvider value={engine}>
		<EpoTextField placeholder="Placeholder" label="Input label" disabled={true} />
	</StyletronProvider>
));

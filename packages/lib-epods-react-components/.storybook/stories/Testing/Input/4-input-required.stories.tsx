import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../../../src';

// const engine
import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Input',
};

storiesOf('Input', module).add('Input Required', () => (
	<StyletronProvider value={engine}>
		<EpoTextField allowed={true} placeholder="Placeholder" label="Input label" required value="" />
	</StyletronProvider>
));

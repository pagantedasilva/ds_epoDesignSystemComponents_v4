import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../../../src';

// const engine
import { engine } from '../../0-Welcome.stories';
import { text, boolean, number, object } from '@storybook/addon-knobs';

export default {
	title: 'Input',
};

storiesOf('Input', module).add('Input Base', () => (
	<StyletronProvider value={engine}>
		<EpoTextField allowed={true} placeholder="Placeholder" />
	</StyletronProvider>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('readonly', () => (
	<StyletronProvider value={engine}>
		<EpoTextField placeholder="Placeholder" aria-label="Read-only input" readonly name="manu" />
	</StyletronProvider>
));

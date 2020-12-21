import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Checkbox } from '..';
import { engine } from './1-checkbox-base.stories';

export default {
	title: 'Checkbox',
};

storiesOf('Spacing|Form/Checkbox', module).add('Checkbox spacing', () => (
	<StyletronProvider value={engine}>
		<Checkbox spacing="mb-xl">Checkbox</Checkbox>
		<Checkbox checked>Checkbox</Checkbox>
		<Checkbox isIndeterminate>Checkbox</Checkbox>
	</StyletronProvider>
));

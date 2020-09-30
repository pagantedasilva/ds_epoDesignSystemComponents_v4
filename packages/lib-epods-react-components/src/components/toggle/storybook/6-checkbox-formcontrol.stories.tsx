import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Checkbox } from '..';
import { DocCheckbox } from '../doc';
import { FormControl } from 'components/form-control';
import { engine } from './1-checkbox-base.stories';

export default {
	title: 'Checkbox',
};

storiesOf('Form/Checkbox/Examples', module).add('Checkbox form control', () => (
	<StyletronProvider value={engine}>
		<FormControl label="Checkbox label" caption="Checkbox caption">
			<Checkbox checked>Checkbox control</Checkbox>
		</FormControl>
	</StyletronProvider>
));

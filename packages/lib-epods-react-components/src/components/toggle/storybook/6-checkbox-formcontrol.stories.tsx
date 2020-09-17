import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Checkbox } from '..';
import { DocCheckbox } from '../doc';
import { FormControl } from 'components/form-control';
export const engine = new Styletron({ prefix: 'epo-checkbox-' });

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

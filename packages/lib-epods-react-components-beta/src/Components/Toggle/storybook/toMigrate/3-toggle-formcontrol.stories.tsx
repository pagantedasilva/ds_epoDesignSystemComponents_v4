import React from 'react';
import { storiesOf } from '@storybook/react';
import { FormControl } from '../../../Form-control';
import ToggleExample from './ToggleExample';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle', module).add('Formcontrol', () => (
		<FormControl label={'label'} caption={'caption'}>
			<ToggleExample text="Toggle" />
		</FormControl>
));

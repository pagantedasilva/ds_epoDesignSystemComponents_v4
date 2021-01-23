import React from 'react';
import { storiesOf } from '@storybook/react';
import ToggleExample from './ToggleExample';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle', module).add('Toggle on off', () => (
		<ToggleExample text="Toggle" type="onoff" />
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from '../ToggleExample';
import { engine } from '../1-toggle-base.stories';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle/Drupal', module).add('Toggle on off', () => (
	<StyletronProvider value={engine}>
		<ToggleExample text="Toggle" type="onoff" />
	</StyletronProvider>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from '../ToggleExample';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocCheckbox as DocToggle } from '../../doc';
export const engine = new Styletron({ prefix: 'epo-toggle-' });

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle/Drupal', module).add('Toggle on off', () => (
	<StyletronProvider value={engine}>
		<ToggleExample text="Toggle" type="onoff" />
	</StyletronProvider>
));

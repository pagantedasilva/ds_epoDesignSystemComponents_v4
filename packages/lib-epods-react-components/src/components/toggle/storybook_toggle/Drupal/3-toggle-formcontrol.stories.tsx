import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from '../ToggleExample';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocCheckbox as DocToggle } from '../../doc';
import { FormControl } from 'components/form-control';
import { engine } from '../1-toggle-base.stories';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle/Drupal', module).add('Formcontrol', () => (
	<StyletronProvider value={engine}>
		<FormControl label={'label'} caption={'caption'}>
			<ToggleExample text="Toggle" />
		</FormControl>
	</StyletronProvider>
));

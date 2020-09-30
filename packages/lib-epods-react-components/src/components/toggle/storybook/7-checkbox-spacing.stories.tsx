import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Checkbox } from '..';
import { DocCheckbox } from '../doc';
export const engine = new Styletron({ prefix: 'epo-checkbox-' });

export default {
	title: 'Checkbox',
};

storiesOf('Form/Checkbox/Examples', module).add('Checkbox spacing', () => (
	<StyletronProvider value={engine}>
		<Checkbox spacing="space-inset-l">Checkbox</Checkbox>
		<Checkbox checked>Checkbox</Checkbox>
		<Checkbox isIndeterminate>Checkbox</Checkbox>
	</StyletronProvider>
));

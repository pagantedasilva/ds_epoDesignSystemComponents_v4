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

storiesOf('Spacing|Form/Checkbox', module).add('Checkbox spacing', () => (
	<StyletronProvider value={engine}>
		<Checkbox spacing="mb-xl">Checkbox</Checkbox>
		<Checkbox checked>Checkbox</Checkbox>
		<Checkbox isIndeterminate>Checkbox</Checkbox>
	</StyletronProvider>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from './ToggleExample';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-toggle-' });

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Toggle', module).add('Toggle Base', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '40%' }}>
			<ToggleExample checkmarkType="toggle" type="yesno" text="Toggle" />
		</div>
	</StyletronProvider>
));

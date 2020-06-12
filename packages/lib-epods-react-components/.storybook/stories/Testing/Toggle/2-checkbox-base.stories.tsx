import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from '../../Examples/ToggleExample';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Toggle', module).add('Checkbox Base', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '40%' }}>
			<ToggleExample checkmarkType="checkbox" text="Checkbox" />
		</div>
	</StyletronProvider>
));

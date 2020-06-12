import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from '../../Examples/DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { select } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Drawer', module).add('Drawer Bottom', () => (
	<StyletronProvider value={engine}>
		<DrawerExample type="bottom" />
	</StyletronProvider>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './1-drawer-right.stories';

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Drawer', module).add('Drawer Left', () => (
	<StyletronProvider value={engine}>
		<DrawerExample type="left" />
	</StyletronProvider>
));

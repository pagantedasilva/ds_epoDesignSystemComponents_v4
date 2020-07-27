import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-drawer-' });

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Drawer', module).add('Drawer Right', () => (
	<StyletronProvider value={engine}>
		<DrawerExample type="right" />
	</StyletronProvider>
));

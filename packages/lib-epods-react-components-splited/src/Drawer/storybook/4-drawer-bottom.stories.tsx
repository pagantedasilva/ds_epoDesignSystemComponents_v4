import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-drawer-base.stories';

export default {
	title: 'Drawer',
};

storiesOf('Overlays/Drawer', module).add('Drawer Bottom', () => (
	<StyletronProvider value={engine}>
		<DrawerExample type="bottom" />
	</StyletronProvider>
));

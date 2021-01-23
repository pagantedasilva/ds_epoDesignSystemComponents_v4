import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Drawer',
};

storiesOf('Overlays/Drawer', module).add('Drawer Left', () => (
	<StyletronProvider value={engine}>
		<DrawerExample type="left" />
	</StyletronProvider>
));

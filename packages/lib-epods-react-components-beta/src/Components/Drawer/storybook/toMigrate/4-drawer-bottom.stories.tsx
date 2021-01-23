import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';



export default {
	title: 'Drawer',
};

storiesOf('Overlays/Drawer', module).add('Drawer Bottom', () => (
	<>
		<DrawerExample type="bottom" />
	</>
));

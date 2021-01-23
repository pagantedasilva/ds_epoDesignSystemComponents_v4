import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification as EpoNotification } from '../../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Overlays/Notification', module).add('Notification spacing', () => (
	<StyletronProvider value={engine}>
		<EpoNotification
			spacing="ml-n-xl"
			kind="info"
			text={msg}
			link={{ text: 'This is a link', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		></EpoNotification>
	</StyletronProvider>
));

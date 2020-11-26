import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification } from '../';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from './1-notification-base.stories';

export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Overlays/Notification', module).add('Notification with link', () => (
	<StyletronProvider value={engine}>
		<Notification
			kind="info"
			text={msg}
			link={{ text: 'This is a link', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		></Notification>
	</StyletronProvider>
));

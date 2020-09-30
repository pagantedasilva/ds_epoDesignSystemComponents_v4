import React from 'react';
import { storiesOf } from '@storybook/react';

import { Link as EpoLink } from '../../..';
import { Icon as EpoIcon } from '../../..';
import { Notification as EpoNotification } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from './1-notification-base.stories';

export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Overlays/Notification/Examples', module).add('Notification spacing', () => (
	<StyletronProvider value={engine}>
		<EpoNotification
			spacing="space-inset-l"
			kind="info"
			text={msg}
			link={{ text: 'This is a link', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		></EpoNotification>
	</StyletronProvider>
));

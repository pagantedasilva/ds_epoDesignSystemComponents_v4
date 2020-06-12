import React from 'react';
import { storiesOf } from '@storybook/react';

import { Link as EpoLink } from '../../../../src';
import { Icon as EpoIcon } from '../../../../src';
import { Notification as EpoNotification } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Notification', module).add('Notification with Link', () => (
	<StyletronProvider value={engine}>
		<EpoNotification
			theme="info"
			text={msg}
			link={{ text: 'This is a link', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		></EpoNotification>
	</StyletronProvider>
));

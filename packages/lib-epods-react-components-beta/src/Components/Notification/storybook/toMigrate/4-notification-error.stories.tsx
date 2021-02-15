import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification as EpoNotification } from '../..';

export default {
	title: 'toMigrate/Notification',
};

const msg = 'User communication coming from the system or from another user, i.e: inbox message';

storiesOf('ToMigrate/Overlays/Notification', module).add('Notification Error', () => (
	<EpoNotification
		kind="negative"
		text={msg}
		externalLink={{ text: 'External action', action: () => alert('click') }}
		link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
	/>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification } from '../..';

export default {
	title: 'toMigrate/Notification',
};

const msg = 'User communication coming from the system or from another user, i.e: inbox message';

storiesOf('ToMigrate/Overlays/Notification', module).add('Notification Success', () => (
	<Notification
		kind="positive"
		text={msg}
		externalLink={{ text: 'External action', action: () => alert('click') }}
		link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
	/>
));

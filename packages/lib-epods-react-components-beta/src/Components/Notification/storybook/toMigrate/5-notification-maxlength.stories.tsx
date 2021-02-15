import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification } from '../..';

export default {
	title: 'toMigrate/Notification',
};

const msg = 'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.';

storiesOf('ToMigrate/Overlays/Notification', module).add('Notification maxLength', () => (
	<Notification
		kind="info"
		text={msg}
		externalLink={{ text: 'External action', action: () => alert('click') }}
		link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
	/>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification } from '../..';

export default {
	title: 'toMigrate/Notification',
};

storiesOf('ToMigrate/Overlays/Notification', module).add('Notification autohide', () => (
	<>
		<Notification
			text={'Here is a clear explanation of the message props: autohide'}
			kind="info"
			autohide
			externalLink={{ text: 'External action', action: () => alert('click') }}
			link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
		<Notification
			text={'Here is a clear explanation of the message props: autohide'}
			kind="negative"
			autohide
			externalLink={{ text: 'External action', action: () => alert('click') }}
			link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
		<Notification
			text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			kind="warning"
			autohide
			autoHideDuration={10000}
			externalLink={{ text: 'External action', action: () => alert('click') }}
			link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
		<Notification
			text={'Here is a clear explanation of the message props: autohide duration= 20000'}
			kind="positive"
			autohide
			autoHideDuration={20000}
			externalLink={{ text: 'External action', action: () => alert('click') }}
			link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
	</>
));

import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification as EpoNotification } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-notif-' });

export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Notification', module).add('Notification Base', () => (
	<StyletronProvider value={engine}>
		<EpoNotification theme="info" text={msg}></EpoNotification>
	</StyletronProvider>
));

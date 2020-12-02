import React from 'react';
import { storiesOf } from '@storybook/react';
import { Icon } from '../../Icon';
import { Notification } from '../';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from './1-notification-base.stories';

export default {
	title: 'Notification',
};

const notificationObject = [
	{
		kind: 'info',
		msg: 'Info! You can save this operation on your personal action list',
		icon: 'info',
	},
	{
		kind: 'warning',
		msg: 'Warning! you will need this information on the next steep',
		icon: 'warning',
	},
	{
		kind: 'negative',
		msg: 'Error! Something went wrong while trying to do the operation',
		icon: 'error',
	},
	{
		kind: 'neutral',
		msg: 'Neutral! Neutral message',
		icon: 'chat',
	},
];

const notification = notificationObject.map((item, key) => (
	<Notification key={Date.now() + '-' + key} kind={item.kind as any} text={item.msg}>
		<Icon icon={item.icon}></Icon>
	</Notification>
));

//let expanded = false;
storiesOf('Overlays/Notification', module).add('Notification kinds', () => (
	<StyletronProvider value={engine}>{notification}</StyletronProvider>
));

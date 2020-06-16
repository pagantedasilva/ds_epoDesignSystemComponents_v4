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

const notificationObject = [
	{
		theme: 'info',
		msg: 'Info! You can save this operation on your personal action list',
		icon: 'info',
	},
	{
		theme: 'warning',
		msg: 'Warning! you will need this information on the next steep',
		icon: 'warning',
	},
	{
		theme: 'error',
		msg: 'Error! Something went wrong while trying to do the operation',
		icon: 'error',
	},
	{
		theme: 'neutral',
		msg: 'Neutral! Neutral message',
		icon: 'chat',
	},
];

const notification = notificationObject.map((item, key) => (
	<EpoNotification key={Date.now() + '-' + key} theme={item.theme} text={item.msg}>
		<EpoIcon icon={item.icon}></EpoIcon>
	</EpoNotification>
));

//let expanded = false;
storiesOf('Notification', module).add('Notification Kinds', () => (
	<StyletronProvider value={engine}>{notification}</StyletronProvider>
));

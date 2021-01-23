import React from 'react';
import { storiesOf } from '@storybook/react';
import { Notification as EpoNotification } from '../../';

import { DocNotification } from '../../doc';


export default {
	title: 'Notification',
};

const msg = 'You can save this operation on your personal action list';

//let expanded = false;
storiesOf('Overlays/Notification', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocNotification],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (				
				<Notification 
					text={'Feedback content'} 
					kind="info"  />
			);
		};`,
		},
	})
	.add('Notification', () => (
		<>
			<EpoNotification kind="info" text={msg}></EpoNotification>
		</>
	));
